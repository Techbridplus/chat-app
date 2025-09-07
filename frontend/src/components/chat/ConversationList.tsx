// src/components/chat/ConversationList.tsx
import React, { memo } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { MessageCircle, Users, Circle } from 'lucide-react';
import type { Conversation, User } from '../../types';
// import { useChat } from '../../hooks/useChat';
import type { UUID } from 'crypto';

interface ConversationListProps {
  conversations: Conversation[];
  activeConversationId: UUID | null;
  currentUser: User;
  onSelectConversation: (conversationId: UUID) => void;
  isUserOnline: (userId: UUID) => boolean;
}

const ConversationListItem = memo<{
  conversation: Conversation;
  isActive: boolean;
  currentUser: User;
  isUserOnline: (userId: UUID) => boolean;
  onClick: () => void;
}>(({ conversation, isActive, currentUser,isUserOnline, onClick }) => {
  // Get the display name for the conversation
  const getDisplayName = () => {
    if (conversation.name) {
      return conversation.name;
    }
    
    // For direct messages, show the other user's name
    const otherParticipants = conversation.participants.filter(
      p => p.id !== currentUser.id
    );
    
    if (otherParticipants.length === 1) {
      return otherParticipants[0].username;
    }
    
    return otherParticipants.map(p => p.username).join(', ');
  };

  // Check if any other participants are online
  const hasOnlineUsers = conversation.participants
    .filter(p => p.id !== currentUser.id)
    .some(p => isUserOnline(p.id));

  const displayName = getDisplayName();
  const isGroup = conversation.participants.length > 2 || conversation.name;
  
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 hover:bg-gray-50 transition-colors duration-150 border-l-4 ${
        isActive 
          ? 'bg-primary-50 border-primary-500' 
          : 'border-transparent hover:border-gray-200'
      }`}
    >
      <div className="flex items-center space-x-3">
        <div className="flex-shrink-0">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            isActive ? 'bg-primary-100' : 'bg-gray-100'
          }`}>
            {isGroup ? (
              <Users className={`w-6 h-6 ${
                isActive ? 'text-primary-600' : 'text-gray-600'
              }`} />
            ) : (
              <div className="relative">
                <MessageCircle className={`w-6 h-6 ${
                  isActive ? 'text-primary-600' : 'text-gray-600'
                }`} />
                {hasOnlineUsers && (
                  <Circle className="absolute -bottom-1 -right-1 w-3 h-3 text-green-500 fill-current" />
                )}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className={`text-sm font-medium truncate ${
              isActive ? 'text-primary-900' : 'text-gray-900'
            }`}>
              {displayName}
            </p>
            <p className="text-xs text-gray-500">
              {formatDistanceToNow(new Date(conversation.created_at), { addSuffix: true })}
            </p>
          </div>
          
          <div className="flex items-center justify-between mt-1">
            <p className="text-sm text-gray-500 truncate">
              {conversation.participants.length} participant{conversation.participants.length !== 1 ? 's' : ''}
            </p>
            
            {hasOnlineUsers && !isGroup && (
              <div className="flex items-center text-xs text-green-600">
                <Circle className="w-2 h-2 mr-1 fill-current" />
                Online
              </div>
            )}
          </div>
        </div>
      </div>
    </button>
  );
});

ConversationListItem.displayName = 'ConversationListItem';

export const ConversationList: React.FC<ConversationListProps> = memo(({
  conversations,
  activeConversationId,
  currentUser,
  onSelectConversation,
  isUserOnline,
}) => {

  if (conversations.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No conversations</h3>
          <p className="text-gray-500">Start a new conversation to get chatting!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="divide-y divide-gray-200">
        {conversations.map((conversation) => (
          <ConversationListItem
            key={conversation.id}
            conversation={conversation}
            isActive={conversation.id === activeConversationId}
            currentUser={currentUser}
            isUserOnline={isUserOnline}
            onClick={() => onSelectConversation(conversation.id)}
          />
        ))}
      </div>
    </div>
  );
});

ConversationList.displayName = 'ConversationList';