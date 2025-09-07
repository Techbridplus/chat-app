// src/components/chat/ChatArea.tsx
import React, { useRef, useEffect } from 'react';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { ChatHeader } from './ChatHeader';
import { useAuth } from '../../hooks/useAuth';
import { useChat } from '../../hooks/useChat';
import { MessageCircle } from 'lucide-react';

export const ChatArea: React.FC = () => {
  const { user } = useAuth();
  const { 
    activeConversation, 
    activeMessages, 
    getTypingUsers, 
    activeConversationId,
    onlineUsers 
  } = useChat();
  const chatAreaRef = useRef<HTMLDivElement>(null);

  const [chatHeight, setChatHeight] = React.useState(400);

  // Calculate available height for messages
  useEffect(() => {
    const updateHeight = () => {
      if (chatAreaRef.current) {
        const rect = chatAreaRef.current.getBoundingClientRect();
        // Subtract header height (80px) and input area height (100px)
        setChatHeight(rect.height - 180);
      }
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  if (!user) return null;

  // Show welcome screen when no conversation is selected
  if (!activeConversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageCircle className="w-10 h-10 text-primary-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Welcome to Real-Time Chat
          </h2>
          <p className="text-gray-600 mb-6">
            Select a conversation from the sidebar to start chatting, or create a new one to get started.
          </p>
          <div className="bg-white rounded-lg p-4 border border-gray-200 text-sm text-gray-600">
            <p className="font-medium mb-2">Features:</p>
            <ul className="space-y-1 text-left">
              <li>• Real-time messaging</li>
              <li>• Online presence indicators</li>
              <li>• Typing indicators</li>
              <li>• Group conversations</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  const typingUsers = getTypingUsers(activeConversationId!);

  return (
    <div ref={chatAreaRef} className="flex-1 flex flex-col bg-white">
      {/* Chat header */}
      <ChatHeader
        conversation={activeConversation}
        currentUser={user}
        onlineUsers={onlineUsers}
      />

      {/* Messages area */}
      <div className="flex-1 overflow-hidden">
        <MessageList
          messages={activeMessages}
          currentUser={user}
          typingUsers={typingUsers}
          height={chatHeight}
        />
      </div>

      {/* Message input */}
      <MessageInput
        conversationId={activeConversation.id}
        disabled={false}
      />
    </div>
  );
};