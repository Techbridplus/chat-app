"use client"

import { useEffect, useRef } from "react"
import { ScrollArea } from "../../components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
// import { useChatStore, type Chat } from "@/lib/store"
import { TypingIndicator } from "./typing-indicator"
import { cn } from "../../lib/utils"
import { format } from "date-fns"
import {useChat} from '..//../hooks/useChat'
import type { UUID } from "crypto"
import { Divide } from "lucide-react"


export function MessageList({activeConversationId}:{activeConversationId:UUID}) {
//   const { users, currentUser } = useChatStore()
  const scrollRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const {messages,isLoading} = useChat()
  if(isLoading || !activeConversationId ) return <div className="flex-1 p-4"> loading</div>
  const group_messages = messages[activeConversationId]

  // useEffect(() => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  // }, [group_messages])

//   const getUserById = (id: string) => users.find((u) => u.id === id)
    // console.log("group_messages :",group_messages)

    if(group_messages?.length <1) return <div className="flex-1 p-4">no messages yet</div>

  return (
    <ScrollArea className="flex-1 p-4 h-1" ref={scrollRef}>
      <div className="space-y-4">
        {group_messages?.map((message, index) => {
          // const sender = getUserById(message.senderId)
          // const isCurrentUser = message.senderId === currentUser?.id
          // const prevMessage = chat.messages[index - 1]
          // const showAvatar = !prevMessage || prevMessage.senderId !== message.senderId
          const isCurrentUser = true

          return (
            <div
              key={message.id}
              className={cn(
                "flex items-end space-x-2 animate-in slide-in-from-bottom-2 duration-300",
                isCurrentUser && "flex-row-reverse space-x-reverse",
              )}
            >
              <div className="w-8 h-8 flex items-end">
                {/* {showAvatar && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={sender?.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      {sender?.name?.[0] || "U"}
                    </AvatarFallback>
                  </Avatar>
                )} */}
              </div>

              <div
                className={cn(
                  "max-w-xs lg:max-w-md px-4 py-2 rounded-2xl glass-strong transition-all duration-200 hover:scale-[1.02]",
                  isCurrentUser
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-card text-card-foreground rounded-bl-md",
                )}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
                <div className="flex items-center justify-between mt-1">
                  <span
                    className={cn(
                      "text-xs opacity-70",
                      isCurrentUser ? "text-primary-foreground/70" : "text-muted-foreground",
                    )}
                  >
                    {format(new Date(message.created_at), "HH:mm")}
                  </span>
                  {/* {isCurrentUser && (
                    <span
                      className={cn(
                        "text-xs opacity-70 transition-colors duration-200",
                        message.status === "read" && "text-blue-400",
                        message.status === "delivered" && "text-gray-400",
                        message.status === "sent" && "text-gray-500",
                      )}
                    >
                      {message.status === "read" && "✓✓"}
                      {message.status === "delivered" && "✓✓"}
                      {message.status === "sent" && "✓"}
                    </span>
                  )} */}
                </div>
              </div>
            </div>
          )
        })}

        {/* <TypingIndicator chatId={message.id} /> */}
        <div ref={messagesEndRef} />
      </div>
    </ScrollArea>
  )
}
