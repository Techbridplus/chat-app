// src/components/chat/MessageInput.tsx
import React, { useState, useRef,  useCallback } from 'react';
import type {KeyboardEvent} from 'react'
import { Send, Smile } from 'lucide-react';
import { useChat } from '../../hooks/useChat';
import { useDebounce } from '../../hooks/useDebounce';

interface MessageInputProps {
  conversationId: number;
  placeholder?: string;
  disabled?: boolean;
}

export const MessageInput: React.FC<MessageInputProps> = ({
  conversationId,
  placeholder = "Type a message...",
  disabled = false,
}) => {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { sendMessage, sendTypingIndicator } = useChat();

  // Debounce typing indicator
  const debouncedMessage = useDebounce(message, 300);
  
  // Send typing indicator when message changes
  React.useEffect(() => {
    if (message.trim() && !disabled) {
      sendTypingIndicator(conversationId);
    }
  }, [debouncedMessage, conversationId, sendTypingIndicator, disabled]);

  // Auto-resize textarea
  const adjustTextareaHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    adjustTextareaHeight();
  };

  const handleSendMessage = async () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || isSending || disabled) return;

    setIsSending(true);
    try {
      await sendMessage(trimmedMessage, conversationId);
      setMessage('');
      
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="border-t bg-white p-4">
      <div className="flex items-end space-x-3">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            disabled={disabled || isSending}
            rows={1}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ minHeight: '42px', maxHeight: '120px' }}
          />
          
          {/* Emoji button (placeholder for future implementation) */}
          <button
            type="button"
            className="absolute bottom-2 right-2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
            disabled={disabled || isSending}
          >
            <Smile className="w-5 h-5" />
          </button>
        </div>
        
        <button
          onClick={handleSendMessage}
          disabled={!message.trim() || isSending || disabled}
          className={`p-2 rounded-lg transition-colors duration-200 ${
            message.trim() && !isSending && !disabled
              ? 'bg-primary-600 text-white hover:bg-primary-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <Send className={`w-5 h-5 ${isSending ? 'animate-pulse' : ''}`} />
        </button>
      </div>
      
      <div className="text-xs text-gray-500 mt-2">
        Press Enter to send, Shift+Enter for new line
      </div>
    </div>
  );
};