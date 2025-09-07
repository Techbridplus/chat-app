// src/components/chat/Sidebar.tsx
import React from 'react';
import { LogOut, Settings, User, MessageCircle } from 'lucide-react';
import type { User as UserType } from '../../types';

interface SidebarProps {
  user: UserType;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ user, onLogout }) => {
  return (
    <div className="flex flex-col h-full bg-gray-900 text-white">
      {/* App header */}
      <div className="flex items-center px-4 py-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-bold text-lg">Chat App</h1>
        </div>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{user.username}</p>
            <p className="text-xs text-gray-400 truncate">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        <button className="w-full text-left px-2 py-2 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors flex items-center space-x-3">
          <MessageCircle className="w-5 h-5" />
          <span>Conversations</span>
        </button>
        
        <button className="w-full text-left px-2 py-2 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors flex items-center space-x-3">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </nav>

      {/* Logout button */}
      <div className="px-2 py-4 border-t border-gray-700">
        <button
          onClick={onLogout}
          className="w-full text-left px-2 py-2 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors flex items-center space-x-3"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
};
