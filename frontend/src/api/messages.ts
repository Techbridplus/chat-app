// src/api/messages.ts
import { apiClient } from './client';
import type { Message, CreateMessageRequest } from '../types';

export const messagesApi = {
  async createMessage(data: CreateMessageRequest): Promise<Message> {
    return apiClient.post('/api/messages/', data);
  },

  async getMessage(id: number): Promise<Message> {
    return apiClient.get(`/api/messages/${id}`);
  },
};