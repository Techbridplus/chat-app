// src/components/chat/ChatPage.tsx
import React, { useState, useEffect } from 'react';
import { Plus, Search, Menu, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useChat } from '../../hooks/useChat';
// import { useSocket } from '../../hooks/useSocket';
import { ConversationList } from './ConversationList';
import { ChatArea } from './ChatArea';
import { Sidebar } from './Sidebar';
import { NewConversationModal } from './NewConversationModal';

export const ChatPage: React.FC = () => {
  const { user, logout } = useAuth();
  const { 
    conversations, 
    activeConversationId, 
    setActiveConversation, 
    isLoading,
    onlineUsers,
    isUserOnline,
  } = useChat();
  // const { isConnected } = useSocket();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNewConversationModalOpen, setIsNewConversationModalOpen] = useState(false);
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

  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!user) return null;

  return (
    <div className="h-screen flex overflow-hidden bg-gray-100">
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 flex z-40 md:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-gray-600 bg-opacity-75"
            onClick={() => setIsSidebarOpen(false)}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full pt-5 pb-4 bg-white">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                type="button"
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setIsSidebarOpen(false)}
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
            <Sidebar user={user} onLogout={logout} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <Sidebar user={user} onLogout={logout} />
        </div>
      </div>

      {/* Main content area */}
      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        {/* Top bar */}
        <div className="relative z-10 flex-shrink-0 flex h-16 bg-white shadow">
          <button
            type="button"
            className="px-4 border-r border-gray-200 text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 md:hidden"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex-1 px-4 flex justify-between items-center">
            <div className="flex-1 flex items-center">
              <h1 className="text-lg font-semibold text-gray-900">
                Real-Time Chat
              </h1>
              
              {/* Connection status indicator */}
              {/*<div className="ml-4 flex items-center">
                <div
                  className={`w-2 h-2 rounded-full mr-2 ${
                    isConnected ? 'bg-green-500' : 'bg-red-500'
                  }`}
                />
                <span
                  className={`text-xs font-medium ${
                    isConnected ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {isConnected ? 'Connected' : 'Disconnected'}
                </span>
              </div> */}
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                Welcome, {user.username}
              </span>
            </div>
          </div>
        </div>

        {/* Chat interface */}
        <div className="flex-1 flex overflow-hidden">
          {/* Conversations list */}
          <div className="flex flex-col w-80 bg-white border-r border-gray-200">
            {/* Search and new conversation */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex space-x-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                  />
                </div>
                <button
                  onClick={() => setIsNewConversationModalOpen(true)}
                  className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  title="New conversation"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Loading state */}
            {isLoading && (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Loading conversations...</p>
                </div>
              </div>
            )}

            {/* Conversations list */}
            {!isLoading && (
              <ConversationList
                conversations={filteredConversations}
                activeConversationId={activeConversationId}
                currentUser={user}
                onSelectConversation={setActiveConversation}
                isUserOnline={isUserOnline}
              />
            )}

            {/* Online users count */}
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <div className="text-xs text-gray-500">
                {onlineUsers.size} user{onlineUsers.size !== 1 ? 's' : ''} online
              </div>
            </div>
          </div>

          {/* Chat area */}
          <div className="flex-1 flex flex-col">
            <ChatArea />
          </div>
        </div>
      </div>

      {/* New conversation modal */}
      {isNewConversationModalOpen && (
        <NewConversationModal
          onClose={() => setIsNewConversationModalOpen(false)}
        />
      )}
    </div>
  );
};
