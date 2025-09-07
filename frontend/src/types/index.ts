// src/types/index.ts
import type { UUID } from "crypto";
export interface User {
    id: UUID;
    email: string;
    username: string;
    created_at: string;
  }
  
  export interface AuthTokenResponse {
    access_token: string;
    token_type: string;
    user: User;
  }
  
  export interface LoginRequest {
    email: string;
    password: string;
  }
  
  export interface RegisterRequest {
    email: string;
    username: string;
    password: string;
  }
  
  export interface Message {
    id: UUID;
    content: string;
    conversation_id: UUID;
    sender_id: UUID;
    sender: User;
    created_at: string;
  }
  
  export interface Conversation {
    id: UUID;
    name: string | null;
    created_at: string;
    participants: User[];
    messages?: Message[];
  }
  
  export interface ConversationWithMessages extends Conversation {
    messages: Message[];
  }
  
  export interface CreateConversationRequest {
    name?: string |null;
    participant_ids: UUID[];
  }
  
  export interface CreateMessageRequest {
    content: string;
    conversation_id: UUID;
  }
  
  // WebSocket event types
  export interface SocketMessage {
    type: string;
    data: any;
  }
  
  export interface NewMessageEvent {
    id: UUID;
    content: string;
    conversation_id: UUID;
    sender_id: UUID;
    sender: User;
    created_at: string;
  }
  
  export interface TypingIndicatorEvent {
    user_id: UUID;
    conversation_id: UUID;
    is_typing: boolean;
  }
  
  export interface UserOnlineEvent {
    user_id: UUID;
  }
  
  export interface UserOfflineEvent {
    user_id: UUID;
  }
  
  export interface JoinRoomEvent {
    conversation_id: UUID;
  }
  
  export interface SendMessageEvent {
    content: string;
    conversation_id: UUID;
  }
  
  // UI State types
  export interface ChatState {
    conversations: Conversation[];
    activeConversationId: UUID | null;
    messages: Record<UUID, Message[]>;
    onlineUsers: Set<UUID>;
    typingUsers: Record<UUID, Set<UUID>>; // conversation_id -> set of user_ids
    isConnected: boolean;
    isLoading: boolean;
    error: string | null;
  }
  
  export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
  }
  
  // API Response types
  export interface ApiResponse<T> {
    data?: T;
    message?: string;
    status_code?: number;
  }
  
  export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    per_page: number;
    pages: number;
  }