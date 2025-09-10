import { io, type Socket } from "socket.io-client"
import { useAuthStore } from '../store/authStore';
import { toast } from 'react-hot-toast';


class SocketManager{
    private socket: Socket | null = null;
    private static instance: SocketManager;

    constructor(){
        const SOCKET_URL = import.meta.env.REACT_APP_SOCKET_URL || 'http://localhost:8000';

            const { token, user } = useAuthStore.getState();
            if (!token || !user) {
                console.warn('SocketManager: No token or user available, connection not established');
                return;
            }
            
            this.socket = io(SOCKET_URL, {
                auth: {
                  token: token,
                },
                path: '/socket.io',
                transports: ['websocket', 'polling'],
                upgrade: true,
                rememberUpgrade: true,
            });

            // Set up connection event handlers
            this.socket.on('connect', () => {
                console.log('Socket connected:', this.socket?.id);
                toast.success('Connected to chat server');
            });

            this.socket.on('disconnect', () => {
                console.log('Socket disconnected');
                toast.error('Disconnected from chat server');
            });

            this.socket.on('connect_error', (error) => {
                console.error('Socket connection error:', error);
                toast.error('Connection failed');
            });

            SocketManager.instance = this;
        }

    public static getInstance(): SocketManager{
        if(!SocketManager.instance){
            SocketManager.instance = new SocketManager();
        }
        return SocketManager.instance;
    }

    public getSocket(){
        return this.socket;
    }

    public connect(){
        if(!this.socket?.connected){
            console.log("[SocketManager] Attempting to connect...")
            this.socket?.connect()
        }
    }

    public disconnect(): void {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }

    public get isConnected(): boolean {
        return this.socket?.connected || false;
    }
}

export const socketmanager = new SocketManager();