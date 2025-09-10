// src/store/chatStore.ts
import { create } from 'zustand';
import type { ChatState, Conversation, Message } from '../types';
import { conversationsApi } from '../api';
import { toast } from 'react-hot-toast';
import type { UUID } from 'crypto';

interface ChatStore extends ChatState {
  // Conversation actions
  fetchConversations: () => Promise<void>;
  setActiveConversation: (conversationId: UUID | null) => void;
  fetchMessages: (conversationId: UUID, limit?: number) => Promise<void>;
  addMessage: (message: Message) => void;
  createConversation: (name: string | null, participantIds: UUID[]) => Promise<Conversation | null>;
  
  // Real-time actions
  setConnectionStatus: (connected: boolean) => void;
  addOnlineUser: (userId: UUID) => void;
  removeOnlineUser: (userId: UUID) => void;
  setOnlineUsers: (userIds: UUID[]) => void;
  
  // Typing indicators
  setTypingUser: (conversationId: UUID, userId: UUID, isTyping: boolean) => void;
  
  // UI state
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  // Initial state
  conversations: [],
  activeConversationId: null,
  messages: {},
  onlineUsers: new Set(),
  typingUsers: {},
  isConnected: false,
  isLoading: true,
  error: null,

  // Conversation actions
  fetchConversations: async () => {
    try {
      set({ isLoading: true, error: null });
      const conversations = await conversationsApi.getConversations();
      
      set({ conversations, isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch conversations';
      set({ error: errorMessage, isLoading: false });
      toast.error(errorMessage);
    }
  },

  setActiveConversation: (conversationId: UUID | null) => {
    set({ activeConversationId: conversationId });
  },

  fetchMessages: async (conversationId: UUID, limit: number = 50) => {
    try {
      const conversationWithMessages = await conversationsApi.getConversationWithMessages(
        conversationId,
        limit
      );
      // console.log("conversationWithMessages :",conversationWithMessages);
      // set((state)=>{
      //   console.log("state :",state)
      //   return {}
      // })
      
      set(state => ({
        messages: {
          ...state.messages,
          [conversationId]: conversationWithMessages.messages,
        },
      }));
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch messages';
      set({ error: errorMessage });
      toast.error(errorMessage);
    }
  },

  addMessage: (message: Message) => {
    // console.log("addMessage called")
    set(state => ({
      messages: {
        // ...state.messages,
        [message.conversation_id]: [
          ...(state.messages[message.conversation_id] || []),
          message,
        ],
      },
    }));
  },

  createConversation: async (name: string | null, participantIds: UUID[]): Promise<Conversation | null> => {
    try {
      set({ isLoading: true, error: null });
      
      const conversation = await conversationsApi.createConversation({
        name,
        participant_ids: participantIds,
      });
      
      set(state => ({
        conversations: [conversation, ...state.conversations],
        isLoading: false,
      }));
      
      toast.success('Conversation created!');
      return conversation;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to create conversation';
      set({ error: errorMessage, isLoading: false });
      toast.error(errorMessage);
      return null;
    }
  },

  // Real-time actions
  setConnectionStatus: (isConnected: boolean) => set({ isConnected }),

  addOnlineUser: (userId: UUID) => {
    set(state => ({
      onlineUsers: new Set([...state.onlineUsers, userId]),
    }));
  },

  removeOnlineUser: (userId: UUID) => {
    set(state => {
      const newOnlineUsers = new Set(state.onlineUsers);
      newOnlineUsers.delete(userId);
      return { onlineUsers: newOnlineUsers };
    });
  },

  setOnlineUsers: (userIds: UUID[]) => {
    set({ onlineUsers: new Set(userIds) });
  },

  // Typing indicators
  setTypingUser: (conversationId: UUID, userId: UUID, isTyping: boolean) => {
    set(state => {
      const newTypingUsers = { ...state.typingUsers };
      
      if (!newTypingUsers[conversationId]) {
        newTypingUsers[conversationId] = new Set();
      }
      
      if (isTyping) {
        newTypingUsers[conversationId].add(userId);
      } else {
        newTypingUsers[conversationId].delete(userId);
        
        // Clean up empty sets
        if (newTypingUsers[conversationId].size === 0) {
          delete newTypingUsers[conversationId];
        }
      }
      
      return { typingUsers: newTypingUsers };
    });
  },

  // UI state
  setLoading: (isLoading: boolean) => set({ isLoading }),
  setError: (error: string | null) => set({ error }),
  clearError: () => set({ error: null }),
}));