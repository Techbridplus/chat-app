// import React from 'react'
import React ,{useEffect} from 'react';
import { ChatSidebar } from "../components/chatt/chat-sidebar"
import { ChatWindow } from "../components/chatt/chat-window"
import { ChatHeader } from "../components/chatt/chat-header"
import { useAuth } from '../hooks/useAuth';
import { setupSocketListeners } from '../lib/SocketListeners';
import { socketmanager } from '../lib/socket';



export const ChatPagee: React.FC = () => {
  const { user, logout } = useAuth();
  if (!user) return null;
  useEffect(() => {
    console.log("[ChatApp] Initializing socket listeners and connection")

    // Setup event listeners
    const cleanup = setupSocketListeners()

    // Connect to socket
    socketmanager.connect()

    // Cleanup on unmount
    return cleanup
  }, [])

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-background via-background to-primary/5">
      <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] -z-50 bg-cover bg-no-repeat bg-center opacity-5" />

      <ChatHeader />

      <div className="flex-1 flex overflow-hidden relative z-10">
        <ChatSidebar />
        <ChatWindow user={user}/>
      </div>
    </div>
  )
}

export default ChatPagee
