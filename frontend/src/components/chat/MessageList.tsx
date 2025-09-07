// src/components/chat/MessageList.tsx
import React, { memo, useEffect, useRef, useMemo } from 'react';
import {List} from 'react-window'
import type {CellComponentProps} from 'react-window'
import { formatDistanceToNow, isToday, isYesterday, format } from 'date-fns';
import type { Message, User } from '../../types';

interface MessageListProps {
  messages: Message[];
  currentUser: User;
  typingUsers: number[];
  height: number;
}

interface MessageItemProps extends CellComponentProps {
    index: number;
    style: React.CSSProperties;
    data: {
        messages: Message[];
        currentUser: User;
        getDateSeparator: (index: number) => string | null;
    };
}

const MessageItem = memo<MessageItemProps>(({ index, style, data }) => {
  const { messages, currentUser, getDateSeparator } = data;
  const message = messages[index];
  const isOwnMessage = message.sender_id === currentUser.id;
  const dateSeparator = getDateSeparator(index);

  return (
    <div style={style} className="px-4">
      {dateSeparator && (
        <div className="flex items-center justify-center my-4">
          <div className="bg-gray-100 px-3 py-1 rounded-full">
            <span className="text-xs font-medium text-gray-600">{dateSeparator}</span>
          </div>
        </div>
      )}
      
      <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-4`}>
        <div className={`max-w-xs lg:max-w-md ${isOwnMessage ? 'order-2' : 'order-1'}`}>
          {!isOwnMessage && (
            <div className="text-sm font-medium text-gray-900 mb-1">
              {message.sender.username}
            </div>
          )}
          
          <div
            className={`px-4 py-2 rounded-lg ${
              isOwnMessage
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-900'
            }`}
          >
            <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
          </div>
          
          <div className={`text-xs text-gray-500 mt-1 ${isOwnMessage ? 'text-right' : 'text-left'}`}>
            {formatDistanceToNow(new Date(message.created_at), { addSuffix: true })}
          </div>
        </div>
      </div>
    </div>
  );
});

MessageItem.displayName = 'MessageItem';

const TypingIndicator = memo<{ usernames: string[] }>(({ usernames }) => {
  if (usernames.length === 0) return null;

  const displayText = usernames.length === 1 
    ? `${usernames[0]} is typing...`
    : `${usernames.slice(0, -1).join(', ')} and ${usernames[usernames.length - 1]} are typing...`;

  return (
    <div className="flex justify-start px-4 mb-4">
      <div className="max-w-xs lg:max-w-md">
        <div className="bg-gray-100 px-4 py-2 rounded-lg">
          <div className="flex items-center space-x-1">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-soft"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-soft" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-soft" style={{ animationDelay: '0.4s' }}></div>
            </div>
            <span className="text-sm text-gray-600 ml-2">{displayText}</span>
          </div>
        </div>
      </div>
    </div>
  );
});

TypingIndicator.displayName = 'TypingIndicator';

export const MessageList: React.FC<MessageListProps> = memo(({
  messages,
  currentUser,
  typingUsers,
  height,
}) => {
  const listRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (listRef.current && messages.length > 0) {
      listRef.current.scrollToItem(messages.length - 1, 'end');
    }
  }, [messages.length]);

  // Generate date separators
  const getDateSeparator = useMemo(() => {
    return (index: number): string | null => {
      if (index === 0) return null;
      
      const currentMessage = messages[index];
      const previousMessage = messages[index - 1];
      
      const currentDate = new Date(currentMessage.created_at);
      const previousDate = new Date(previousMessage.created_at);
      
      // Check if dates are different
      if (currentDate.toDateString() !== previousDate.toDateString()) {
        if (isToday(currentDate)) {
          return 'Today';
        } else if (isYesterday(currentDate)) {
          return 'Yesterday';
        } else {
          return format(currentDate, 'MMMM d, yyyy');
        }
      }
      
      return null;
    };
  }, [messages]);

  // Prepare data for virtualized list
  const listData = useMemo(() => ({
    messages,
    currentUser,
    getDateSeparator,
  }), [messages, currentUser, getDateSeparator]);

  // Calculate item size (dynamic based on content would be better, but this is simpler)
  const itemSize = 120; // Approximate height per message

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            {/* <MessageCircle className="w-8 h-8 text-gray-400" /> */}
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No messages yet</h3>
          <p className="text-gray-500">Send a message to start the conversation!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-hidden">
      {/* <List
        ref={listRef}
        height={height}
        itemCount={messages.length}
        itemSize={itemSize}
        itemData={listData}
        className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
      >
        {MessageItem}
      </List> */}
      
      {typingUsers.length > 0 && (
        <div className="border-t bg-white">
          <TypingIndicator 
            usernames={typingUsers.map(userId => 
              messages.find(m => m.sender_id === userId)?.sender.username || 'Unknown'
            )} 
          />
        </div>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  );
});

MessageList.displayName = 'MessageList';