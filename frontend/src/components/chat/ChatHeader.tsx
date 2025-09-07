// src/components/chat/ChatHeader.tsx
import React from 'react';
import { MoreHorizontal, Users, Circle } from 'lucide-react';
import type { Conversation, User } from '../../types';

interface ChatHeaderProps {
  conversation: Conversation;
  currentUser: User;
  onlineUsers: Set<number>;
  onMenuClick?: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  conversation,
  currentUser,
  onlineUsers,
  onMenuClick,
}) => {
  const getDisplayName = () => {
    if (conversation.name) {
      return conversation.name;
    }
    
    const otherParticipants = conversation.participants.filter(
      p => p.id !== currentUser.id
    );
    
    if (otherParticipants.length === 1) {
      return otherParticipants[0].username;
    }
    
    return otherParticipants.map(p => p.username).join(', ');
  };

  const getSubtitle = () => {
    const otherParticipants = conversation.participants.filter(
      p => p.id !== currentUser.id
    );
    
    if (conversation.participants.length === 2) {
      // Direct message
      const otherUser = otherParticipants[0];
      const isOnline = onlineUsers.has(otherUser.id);
      return isOnline ? 'Online' : 'Offline';
    }
    
    // Group chat
    const onlineCount = otherParticipants.filter(p => onlineUsers.has(p.id)).length;
    return `${conversation.participants.length} members, ${onlineCount} online`;
  };

  const isDirectMessage = conversation.participants.length === 2;
  const otherUser = isDirectMessage 
    ? conversation.participants.find(p => p.id !== currentUser.id)
    : null;
  const isOtherUserOnline = otherUser ? onlineUsers.has(otherUser.id) : false;

  return (
    <div className="border-b bg-white px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center relative">
              {isDirectMessage ? (
                <>
                  <div className="w-8 h-8 bg-primary-200 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary-700">
                      {otherUser?.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  {isOtherUserOnline && (
                    <Circle className="absolute -bottom-1 -right-1 w-3 h-3 text-green-500 fill-current border-2 border-white rounded-full" />
                  )}
                </>
              ) : (
                <Users className="w-5 h-5 text-primary-600" />
              )}
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-semibold text-gray-900 truncate">
              {getDisplayName()}
            </h1>
            <p className={`text-sm ${
              isDirectMessage && isOtherUserOnline 
                ? 'text-green-600' 
                : 'text-gray-500'
            }`}>
              {getSubtitle()}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={onMenuClick}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};