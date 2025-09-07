// src/utils/constants.ts
export const API_ENDPOINTS = {
    AUTH: {
      LOGIN: '/api/auth/login',
      REGISTER: '/api/auth/register',
      TOKEN: '/api/auth/token',
    },
    CONVERSATIONS: {
      LIST: '/api/conversations/',
      CREATE: '/api/conversations/',
      GET: (id: number) => `/api/conversations/${id}`,
      MESSAGES: (id: number) => `/api/conversations/${id}/messages`,
    },
    MESSAGES: {
      CREATE: '/api/messages/',
      GET: (id: number) => `/api/messages/${id}`,
    },
  } as const;
  
  export const SOCKET_EVENTS = {
    // Connection events
    CONNECT: 'connect',
    DISCONNECT: 'disconnect',
    CONNECT_ERROR: 'connect_error',
    
    // Room events
    JOIN_ROOM: 'join_room',
    LEAVE_ROOM: 'leave_room',
    
    // Message events
    SEND_MESSAGE: 'send_message',
    NEW_MESSAGE: 'new_message',
    
    // Typing events
    TYPING_INDICATOR: 'typing_indicator',
    
    // Presence events
    USER_ONLINE: 'user_online',
    USER_OFFLINE: 'user_offline',
    GET_ONLINE_USERS: 'get_online_users',
    
    // Room events
    USER_JOINED_ROOM: 'user_joined_room',
    USER_LEFT_ROOM: 'user_left_room',
  } as const;
  
  export const STORAGE_KEYS = {
    AUTH_TOKEN: 'chat_token',
    USER_DATA: 'chat_user',
  } as const;
  