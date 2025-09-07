// src/hooks/useSocket.ts
import { useEffect, useCallback, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../store/authStore';
import { useChatStore } from '../store/chatStore';
import type { 
  NewMessageEvent, 
  TypingIndicatorEvent, 
  UserOnlineEvent, 
  UserOfflineEvent 
} from '../types';
import { toast } from 'react-hot-toast';
import type { UUID } from 'crypto';

const SOCKET_URL = import.meta.env.REACT_APP_SOCKET_URL || 'http://localhost:8000';

export const useSocket = () => {
  const socketRef = useRef<Socket | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  
  const { token, user, isAuthenticated } = useAuthStore();

  const { 
    addMessage, 
    setConnectionStatus, 
    addOnlineUser, 
    removeOnlineUser,
    setTypingUser,
    activeConversationId 
  } = useChatStore();

  // Initialize socket connection
  const connect = useCallback(() => {
    if (!token || !user || socketRef.current) return;

    console.log('Connecting to socket...');
    
    socketRef.current = io(SOCKET_URL, {
      auth: {
        token: token,
      },
      path: '/socket.io',
      transports: ['websocket', 'polling'],
      upgrade: true,
      rememberUpgrade: true,
    });
 
    const socket = socketRef.current;

    // Connection events
    socket.on('connect', () => {
      console.log('Connected to socket server');
      setConnectionStatus(true);
      toast.success('Connected to chat server');
    });

    socket.on('disconnect', (reason) => {
      console.log('Disconnected from socket server:', reason);
      setConnectionStatus(false);
      
      if (reason === 'io server disconnect') {
        // Server initiated disconnect, don't reconnect automatically
        toast.error('Disconnected from server');
      } else {
        // Client or network issue, attempt reconnection
        toast.error('Connection lost. Reconnecting...');
        attemptReconnection();
      }
    });

    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
      setConnectionStatus(false);
      toast.error('Failed to connect to chat server');
      attemptReconnection();
    });

    // Chat events
    socket.on('new_message', (data: NewMessageEvent) => {
      console.log('New message received:', data);
      addMessage({
        id: data.id,
        content: data.content,
        conversation_id: data.conversation_id,
        sender_id: data.sender_id,
        sender: data.sender,
        created_at: data.created_at,
      });
      
      // Show notification for messages not from current user
      if (data.sender_id !== user.id) {
        toast.success(`New message from ${data.sender.username}`);
      }
    });

    // Typing indicator events
    socket.on('typing_indicator', (data: TypingIndicatorEvent) => {
      if (data.user_id !== user.id) { // Don't show own typing
        setTypingUser(data.conversation_id, data.user_id, data.is_typing);
      }
    });

    // User presence events
    socket.on('user_online', (data: UserOnlineEvent) => {
      addOnlineUser(data.user_id);
    });

    socket.on('user_offline', (data: UserOfflineEvent) => {
      removeOnlineUser(data.user_id);
    });

    // Room events
    socket.on('user_joined_room', (data: any) => {
      console.log('User joined room:', data);
    });

    socket.on('user_left_room', (data: any) => {
      console.log('User left room:', data);
    });

  }, [token, user, setConnectionStatus, addMessage, addOnlineUser, removeOnlineUser, setTypingUser]);

  // Attempt reconnection with exponential backoff
  const attemptReconnection = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    
    reconnectTimeoutRef.current = setTimeout(() => {
      if (isAuthenticated && !socketRef.current?.connected) {
        console.log('Attempting to reconnect...');
        connect();
      }
    }, 5000); // 5 second delay
  }, [isAuthenticated, connect]);

  // Disconnect socket
  const disconnect = useCallback(() => {
    if (socketRef.current) {
      console.log('Disconnecting socket...');
      socketRef.current.disconnect();
      socketRef.current = null;
      setConnectionStatus(false);
    }
    
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
  }, [setConnectionStatus]);

  // Join conversation room
  const joinRoom = useCallback((conversationId: UUID) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('join_room', { conversation_id: conversationId });
    }
  }, []);

  // Leave conversation room
  const leaveRoom = useCallback((conversationId: UUID) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('leave_room', { conversation_id: conversationId });
    }
  }, []);

  // Send message via socket
  const sendMessage = useCallback((content: string, conversationId: UUID) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('send_message', {
        content,
        conversation_id: conversationId,
      });
    }
  }, []);

  // Send typing indicator
  const sendTypingIndicator = useCallback((conversationId: UUID, isTyping: boolean) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('typing_indicator', {
        conversation_id: conversationId,
        is_typing: isTyping,
      });
    }
  }, []);

  // Auto-send typing stopped after delay
  const handleTyping = useCallback((conversationId: UUID) => {
    sendTypingIndicator(conversationId, true);
    
    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    // Set new timeout to stop typing indicator
    typingTimeoutRef.current = setTimeout(() => {
      sendTypingIndicator(conversationId, false);
    }, 3000); // Stop typing after 3 seconds of inactivity
  }, [sendTypingIndicator]);

  // Get online users
  const getOnlineUsers = useCallback(() => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('get_online_users');
    }
  }, []);

  // Effect to handle connection based on auth state
  useEffect(() => {
    if (isAuthenticated && token && user) {
      connect();
    } else {
      disconnect();
    }

    return () => {
      disconnect();
    };
  }, [isAuthenticated, token, user, connect, disconnect]);

  // Auto-join active conversation room
  useEffect(() => {
    if (activeConversationId && socketRef.current?.connected) {
      joinRoom(activeConversationId);
    }
  }, [activeConversationId, joinRoom]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      disconnect();
    };
  }, [disconnect]);

  return {
    socket: socketRef.current,
    isConnected: socketRef.current?.connected || false,
    joinRoom,
    leaveRoom,
    sendMessage,
    sendTypingIndicator: handleTyping,
    getOnlineUsers,
  };
};
