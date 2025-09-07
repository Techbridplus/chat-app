// src/api/conversations.ts
import { apiClient } from './client';
import type { UUID } from 'crypto';
import type{ 
  Conversation, 
  ConversationWithMessages, 
  CreateConversationRequest 
} from '../types';

export const conversationsApi = {
  async getConversations(): Promise<Conversation[]> {
    return apiClient.get('/api/conversations/');
  },

  async getConversation(id: UUID): Promise<Conversation> {
    return apiClient.get(`/api/conversations/${id}`);
  },

  async getConversationWithMessages(
    id: UUID, 
    limit: number = 50
  ): Promise<ConversationWithMessages> {
    return apiClient.get(`/api/conversations/${id}/messages?limit=${limit}`);
  },

  async createConversation(data: CreateConversationRequest): Promise<Conversation> {
    return apiClient.post('/api/conversations/', data);
  },
};