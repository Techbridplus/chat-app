"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../components/ui/tooltip"
// import { useChatStore } from "@/lib/store"
// import { useToast } from "@/hooks/use-toast"
// import { useSoundEffects } from "@/components/ui/sound-effects"
import { Send, Paperclip, Smile, Mic, ImageIcon } from "lucide-react"
import { cn } from "../../lib/utils"
import type { UUID } from "crypto"
// import { useAuth } from "../../hooks/useAuth"
import type { Message, User } from "../../types"
import { useChat } from "../../hooks/useChat"

interface EnhancedMessageInputProps {
  activeConversationId: UUID;
  user: User
  // sendMessage:(message:string,activeConversationId:UUID) => void
}

export function EnhancedMessageInput({ activeConversationId,user }:EnhancedMessageInputProps) {

  const [message, setMessage] = useState("")
  const [isCurrentlyTyping, setIsCurrentlyTyping] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const {sendMessage} = useChat()
//   const { sendMessage, currentUser, chats, setTyping } = useChatStore()
//   const { toast } = useToast()
//   const { playSound } = useSoundEffects()

//   const chat = chats.find((c) => c.id === chatId)
//   const otherUserId = chat?.participants.find((id) => id !== currentUser?.id)

//   useEffect(() => {
//     if (!currentUser?.id || !otherUserId) return

//     if (message.trim() && !isCurrentlyTyping) {
//       setIsCurrentlyTyping(true)
//       setTyping(currentUser.id, true)
//     } else if (!message.trim() && isCurrentlyTyping) {
//       setIsCurrentlyTyping(false)
//       setTyping(currentUser.id, false)
//     }

//     const timeout = setTimeout(() => {
//       if (isCurrentlyTyping) {
//         setIsCurrentlyTyping(false)
//         setTyping(currentUser.id, false)
//       }
//     }, 3000)

//     return () => clearTimeout(timeout)
//   }, [message, currentUser?.id, otherUserId, isCurrentlyTyping, setTyping])

  const handleSend = () => {
    if (!message.trim() || !user) return

    // const chat = chats.find((c) => c.id === chatId)
    // if (!chat) return

    // const receiverId = chat.participants.find((id) => id !== currentUser.id)
    // if (!receiverId) return

    // setIsCurrentlyTyping(false)
    // setTyping(currentUser.id, false)
    // console.log("message :",message.trim())
    
    sendMessage(message.trim(),activeConversationId)

    // playSound("message")
    setMessage("")

    // Focus back to input for better UX
    inputRef.current?.focus()
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleFileAttach = () => {
    // toast({
    //   title: "File Upload",
    //   description: "File upload feature coming soon!",
    // })
  }

  const handleVoiceRecord = () => {
    setIsRecording(!isRecording)
    // toast({
    //   title: isRecording ? "Recording Stopped" : "Recording Started",
    //   description: isRecording ? "Voice message saved" : "Speak your message",
    // })
  }

  const handleImageUpload = () => {
    // toast({
    //   title: "Image Upload",
    //   description: "Image sharing feature coming soon!",
    // })
  }

  return (
    <TooltipProvider>
      <div className="glass-strong border-t border-border/50 p-4">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={handleFileAttach} className="glass hover:glass-strong">
                  <Paperclip className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Attach File</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={handleImageUpload} className="glass hover:glass-strong">
                  <ImageIcon className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Share Image</TooltipContent>
            </Tooltip>
          </div>

          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="glass-strong pr-12 transition-all duration-200 focus:ring-2 focus:ring-primary/50"
            />
            <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
              <Smile className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex space-x-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleVoiceRecord}
                  className={cn(
                    "glass hover:glass-strong transition-all duration-200",
                    isRecording && "bg-red-500/20 text-red-500 animate-pulse",
                  )}
                >
                  <Mic className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Voice Message</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  onClick={handleSend}
                  disabled={!message.trim()}
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Send Message</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
