// src/components/chat/NewConversationModal.tsx
import React, { useState } from 'react';
import { X, Search, Users, Plus } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useChat } from '../../hooks/useChat';

interface NewConversationModalProps {
  onClose: () => void;
}

export const NewConversationModal: React.FC<NewConversationModalProps> = ({ onClose }) => {
  const { user } = useAuth();
  const { createConversation } = useChat();
  
  const [conversationName, setConversationName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUserIds, setSelectedUserIds] = useState<number[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  
  // Mock users for demo - in real app, you'd fetch this from an API
  const availableUsers = [
    { id: 2, username: 'alice', email: 'alice@example.com' },
    { id: 3, username: 'bob', email: 'bob@example.com' },
    { id: 4, username: 'charlie', email: 'charlie@example.com' },
  ].filter(u => u.id !== user?.id);

  const filteredUsers = availableUsers.filter(u =>
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUserToggle = (userId: number) => {
    setSelectedUserIds(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleCreateConversation = async () => {
    if (selectedUserIds.length === 0 || !user) return;

    setIsCreating(true);
    try {
      const conversation = await createConversation(
        conversationName.trim() || null,
        selectedUserIds
      );
      
      if (conversation) {
        onClose();
      }
    } catch (error) {
      console.error('Failed to create conversation:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const isGroupChat = selectedUserIds.length > 1;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <Plus className="w-4 h-4 text-primary-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">
              New Conversation
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Conversation name (for group chats) */}
          {isGroupChat && (
            <div>
              <label htmlFor="conversationName" className="block text-sm font-medium text-gray-700 mb-2">
                Conversation Name (Optional)
              </label>
              <input
                id="conversationName"
                type="text"
                value={conversationName}
                onChange={(e) => setConversationName(e.target.value)}
                placeholder="Enter a name for this group..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          )}

          {/* User search */}
          <div>
            <label htmlFor="userSearch" className="block text-sm font-medium text-gray-700 mb-2">
              Add People
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                id="userSearch"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search users..."
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>

          {/* Selected users */}
          {selectedUserIds.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                Selected ({selectedUserIds.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedUserIds.map(userId => {
                  const user = availableUsers.find(u => u.id === userId);
                  return user ? (
                    <span
                      key={userId}
                      className="inline-flex items-center px-2 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                    >
                      {user.username}
                      <button
                        onClick={() => handleUserToggle(userId)}
                        className="ml-1 text-primary-600 hover:text-primary-800"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          )}

          {/* User list */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Available Users</p>
            <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-lg">
              {filteredUsers.length === 0 ? (
                <div className="p-4 text-center text-gray-500 text-sm">
                  {searchQuery ? 'No users found' : 'No users available'}
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {filteredUsers.map(user => (
                    <button
                      key={user.id}
                      onClick={() => handleUserToggle(user.id)}
                      className="w-full p-3 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-gray-600">
                            {user.username.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{user.username}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                      </div>
                      {selectedUserIds.includes(user.id) && (
                        <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center">
                          <X className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 px-6 py-4 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleCreateConversation}
            disabled={selectedUserIds.length === 0 || isCreating}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {isCreating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                <span>Creating...</span>
              </>
            ) : (
              <>
                <Users className="w-4 h-4" />
                <span>Create Conversation</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};