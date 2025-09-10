// src/hooks/useSocket.ts
import { useEffect, useCallback, useRef } from 'react';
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
import { socketmanager } from '../lib/socket';

export const useSocket = () => {

  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // const { token, user, isAuthenticated } = useAuthStore();

  const {
    addMessage,
    setConnectionStatus,
    addOnlineUser,
    removeOnlineUser,
    setTypingUser,
    activeConversationId
  } = useChatStore();

  // Initialize socket connection
    // if (!token || !user) return;

    // console.log('Connecting to socket...');
    // const socket = socketmanager.getSocket();

    // if (!socket) {
    //   console.warn('Socket not available from SocketManager');
    //   return;
    // }

    // Connection events
    // socket.on('connect', () => {
    //   setConnectionStatus(true);
    //   toast.success('Connected to chat server');
    // });

    // socket.on('disconnect', () => {
    //   setConnectionStatus(false);
    //   toast.error('Disconnected from chat server');
    // });

    // socket.on('connect_error', (error) => {
    //   console.error('Socket connection error:', error);
    //   setConnectionStatus(false);
    //   toast.error('Connection failed');
    // });

    // Message events
    // socket.on('new_message', (data: NewMessageEvent) => {
    //   console.log('New message received:', data);
      // addMessage({
      //   id: data.id,
      //   content: data.content,
      //   conversation_id: data.conversation_id,
      //   sender_id: data.sender_id,
      //   sender: data.sender,
      //   created_at: data.created_at,
      // });

      // Show notification for messages not from current user
    //   if (data.sender_id !== user.id) {
    //     toast.success(`New message from ${data.sender.username}`);
    //   }
    // });

    // Typing indicator events
    // socket.on('typing_indicator', (data: TypingIndicatorEvent) => {
    //   if (data.user_id !== user.id) { // Don't show own typing
    //     setTypingUser(data.conversation_id, data.user_id, data.is_typing);
    //   }
    // });

    // // User presence events
    // socket.on('user_online', (data: UserOnlineEvent) => {
    //   addOnlineUser(data.user_id);
    // });

    // socket.on('user_offline', (data: UserOfflineEvent) => {
    //   removeOnlineUser(data.user_id);
    // });

    // // Room events
    // socket.on('user_joined_room', (data: any) => {
    //   console.log('User joined room:', data);
    // });

    // socket.on('user_left_room', (data: any) => {
    //   console.log('User left room:', data);
    // });


  // Attempt reconnection with exponential backoff


  // Disconnect socket
  // const disconnect = useCallback(() => {
  //   console.log('Disconnecting socket...');
  //   socketmanager.disconnect();
  //   setConnectionStatus(false);

  //   if (reconnectTimeoutRef.current) {
  //     clearTimeout(reconnectTimeoutRef.current);
  //     reconnectTimeoutRef.current = null;
  //   }
  // }, [setConnectionStatus]);

  // Join conversation room
  const joinRoom = useCallback((conversationId: UUID) => {
    const socket = socketmanager.getSocket();
    if (socket?.connected) {
      socket.emit('join_room', { conversation_id: conversationId });
    }
  }, []);

  // Leave conversation room
  const leaveRoom = useCallback((conversationId: UUID) => {
    const socket = socketmanager.getSocket();
    if (socket?.connected) {
      socket.emit('leave_room', { conversation_id: conversationId });
    }
  }, []);

  // Send message via socket
  const sendMessage = useCallback((content: string, conversationId: UUID) => {
    const socket = socketmanager.getSocket();
    if (socket?.connected) {
      socket.emit('send_message', {
        content,
        conversation_id: conversationId,
      });
    }
  }, []);

  // Send typing indicator
  const sendTypingIndicator = useCallback((conversationId: UUID, isTyping: boolean) => {
    const socket = socketmanager.getSocket();
    if (socket?.connected) {
      socket.emit('typing_indicator', {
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
    const socket = socketmanager.getSocket();
    if (socket?.connected) {
      socket.emit('get_online_users');
    }
  }, []);

  // Effect to handle connection based on auth state
  // useEffect(() => {
  //   if (isAuthenticated && token && user) {
  //     connect();
  //   } else {
  //     disconnect();
  //   }
  // }, [isAuthenticated, token, user, connect, disconnect]);

  // Auto-join active conversation room
  useEffect(() => {
    if (activeConversationId && socketmanager.isConnected) {
      joinRoom(activeConversationId);
    }
  }, [activeConversationId, joinRoom]);

  // Cleanup on unmount
  // useEffect(() => {
  //   return () => {
  //     if (typingTimeoutRef.current) {
  //       clearTimeout(typingTimeoutRef.current);
  //     }
  //     if (reconnectTimeoutRef.current) {
  //       clearTimeout(reconnectTimeoutRef.current);
  //     }
  //     disconnect();
  //   };
  // }, [disconnect]);

  return {
    socket: socketmanager.getSocket(),
    isConnected: socketmanager.isConnected,
    joinRoom,
    leaveRoom,
    sendMessage,
    sendTypingIndicator: handleTyping,
    getOnlineUsers,
  };
};