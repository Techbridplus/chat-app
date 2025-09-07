// src/hooks/useChat.ts
import { useEffect, useCallback } from 'react';
import { useChatStore } from '../store/chatStore';
import { useSocket } from './useSocket';
import type { UUID } from 'crypto';

export const useChat = () => {
  const {
    conversations,
    activeConversationId,
    messages,
    onlineUsers,
    typingUsers,
    isConnected,
    isLoading,
    error,
    fetchConversations,
    setActiveConversation,
    fetchMessages,
    createConversation,
    clearError,
  } = useChatStore();

  const { sendMessage, sendTypingIndicator } = useSocket();

  // Fetch conversations on mount
  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  // Fetch messages when active conversation changes
  useEffect(() => {
    if (activeConversationId) {
      fetchMessages(activeConversationId);
    }
  }, [activeConversationId, fetchMessages]);

  const handleSendMessage = useCallback((content: string, conversationId: UUID) => {
    sendMessage(content, conversationId);
  }, [sendMessage]);

  const handleSetActiveConversation = useCallback((conversationId: UUID | null) => {
    setActiveConversation(conversationId);
  }, [setActiveConversation]);

  const handleCreateConversation = useCallback(async (name: string | null, participantIds: UUID[]) => {
    const conversation = await createConversation(name, participantIds);
    if (conversation) {
      setActiveConversation(conversation.id);
    }
    return conversation;
  }, [createConversation, setActiveConversation]);

  const getActiveConversation = useCallback(() => {
    return activeConversationId 
      ? conversations.find(conv => conv.id === activeConversationId) 
      : null;
  }, [conversations, activeConversationId]);

  const getActiveMessages = useCallback(() => {
    return activeConversationId ? messages[activeConversationId] || [] : [];
  }, [messages, activeConversationId]);

  const getTypingUsers = useCallback((conversationId: UUID) => {
    return Array.from(typingUsers[conversationId] || []);
  }, [typingUsers]);

  const isUserOnline = useCallback((userId: UUID) => {
    return onlineUsers.has(userId);
  }, [onlineUsers]);

  return {
    // State
    conversations,
    activeConversationId,
    messages,
    onlineUsers,
    typingUsers,
    isConnected,
    isLoading,
    error,
    
    // Actions
    fetchConversations,
    setActiveConversation: handleSetActiveConversation,
    fetchMessages,
    sendMessage: handleSendMessage,
    sendTypingIndicator,
    createConversation: handleCreateConversation,
    clearError,
    
    // Computed values
    activeConversation: getActiveConversation(),
    activeMessages: getActiveMessages(),
    getTypingUsers,
    isUserOnline,
  };
};