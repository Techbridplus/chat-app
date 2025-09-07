// import React from 'react'
import React, { useState, useEffect } from 'react';
import { ChatSidebar } from "../components/chatt/chat-sidebar"
import { ChatWindow } from "../components/chatt/chat-window"
import { ChatHeader } from "../components/chatt/chat-header"
import { ChatLoading } from "../components/chatt/chat-loading"
import { useAuth } from '../hooks/useAuth';
import { useChat } from '../hooks/useChat';
import { useSocket } from '../hooks/useSocket';


export const ChatPagee: React.FC = () => {
  const { user, logout } = useAuth();
  const {
    conversations,
    activeConversationId,
    setActiveConversation,
    isLoading,
    onlineUsers,
    isUserOnline,
  } = useChat();
  const { isConnected } = useSocket();
  const [searchQuery, setSearchQuery] = useState('');
  // // Filter conversations based on search query
  const filteredConversations = conversations.filter(conversation => {
    if (!searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase();

    // Search by conversation name
    if (conversation.name?.toLowerCase().includes(query)) return true;

    // Search by participant names
    return conversation.participants.some(participant =>
      participant.username.toLowerCase().includes(query) ||
      participant.email.toLowerCase().includes(query)
    );
  });

  if (!user) return null;

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-background via-background to-primary/5">
      <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] -z-50 bg-cover bg-no-repeat bg-center opacity-5" />

      <ChatHeader />

      <div className="flex-1 flex overflow-hidden relative z-10">
        <ChatSidebar {...user} />
        <ChatWindow />
      </div>
    </div>
  )
}

export default ChatPagee
