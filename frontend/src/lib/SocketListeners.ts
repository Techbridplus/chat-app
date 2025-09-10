import { socketmanager } from '../lib/socket';
import { useChatStore } from '../store/chatStore';
import { useAuthStore } from '../store/authStore';
import { toast } from 'react-hot-toast';
import type {
    NewMessageEvent,
    TypingIndicatorEvent,
    UserOnlineEvent,
    UserOfflineEvent
  } from '../types';

  export function setupSocketListeners(): () => void {
    console.log("socket listener called")
    const { user } = useAuthStore.getState();
    const { addMessage } = useChatStore.getState();
  
    if (!user) return () => {};
  
    const socket = socketmanager.getSocket();
    if (!socket) {
      console.warn('Socket not available from SocketManager');
      return () => {};
    }
  
    const handleNewMessage = (data: NewMessageEvent) => {
      console.log('New message received:', data);
      addMessage({
        id: data.id,
        content: data.content,
        conversation_id: data.conversation_id,
        sender_id: data.sender_id,
        sender: data.sender,
        created_at: data.created_at,
      });
  
      if (data.sender_id !== user.id) {
        toast.success(`New message from ${data.sender.username}`);
      }
    };
  
    // socket.off('new_message', handleNewMessage);
    socket.on('new_message', handleNewMessage);
  
    return () => {
      socket.off('new_message', handleNewMessage);
    };
  }