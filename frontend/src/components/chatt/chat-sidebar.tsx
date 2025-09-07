"use client"

// import { useChatStore } from "@/lib/store"
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { ScrollArea } from "../../components/ui/scroll-area"
import { OnlineStatus } from "./online-status"
import { cn } from "../../lib/utils"
import { formatDistanceToNow } from "date-fns"
import { useChat } from "../../hooks/useChat"
import type {User,Conversation} from '../../types/index'
import type { UUID } from "crypto"


export function ChatSidebar(user:User) {
//   const { chats, users, activeChat, setActiveChat, currentUser, isTyping } = useChatStore()
  const {conversations,activeConversationId,setActiveConversation, isUserOnline} = useChat()
  if(activeConversationId)
  console.log("isUserOnline :",isUserOnline(activeConversationId))

  // const getChatDisplayInfo = (conversation: Conversation) => {
  //   const otherParticipant = conversation.participants.find((id: UUID) => id !== conversation?.id)
  //   const isUserTyping = otherParticipant ? isTyping[otherParticipant] : false

  //   return {
  //     name: conversation.name || user?.name || "Unknown User",
  //     avatar: "/diverse-user-avatars.png",
  //     status:  "offline",
  //     lastMessage: isUserTyping ? "typing..." : conversation.lastMessage?.content || "No messages yet",
  //     timestamp: conversation.lastMessage?.timestamp,
  //     unreadCount: conversation.unreadCount,
  //     isTyping: isUserTyping,

  //   }
  // }

  return (
    <div className="w-80 glass-strong border-r border-border/50 flex flex-col">
      <div className="p-4 border-b border-border/50">
        <h2 className="text-lg font-semibold">Chats</h2>
        <p className="text-sm text-muted-foreground">{conversations.length} conversations</p>
      </div>

      <OnlineStatus />

      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {conversations.map((conversation) => {
            // const info = getChatDisplayInfo(chat)
            const isActive = activeConversationId === conversation.id

            return (
              <button
                key={conversation.id}
                onClick={() => setActiveConversation(conversation.id)}
                className={cn(
                  "w-full p-3 rounded-lg text-left transition-all duration-200 hover:glass",
                  isActive && "glass bg-primary/10 border border-primary/20",
                )}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={"/placeholder_user.svg"} />
                      <AvatarFallback className="bg-primary text-primary-foreground">{conversation.name}</AvatarFallback>
                    </Avatar>
                    {/* <div
                      className={cn(
                        "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background transition-colors duration-200",
                        info.status === "online" && "bg-green-500 animate-pulse",
                        info.status === "away" && "bg-yellow-500",
                        info.status === "offline" && "bg-gray-500",
                      )}
                    /> */}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium truncate">{conversation.name}</h3>
                      {/* {info.timestamp && !info.isTyping && (
                        <span className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(info.timestamp), { addSuffix: true })}
                        </span>
                      )} */}
                    </div>
                    <div className="flex items-center justify-between">
                      {/* <p
                        className={cn(
                          "text-sm truncate",
                          info.isTyping ? "text-primary italic animate-pulse" : "text-muted-foreground",
                        )}
                      >
                        {info.lastMessage}
                      </p> */}
                      {/* {info.unreadCount > 0 && (
                        <Badge variant="default" className="ml-2 bg-primary text-primary-foreground animate-bounce">
                          {info.unreadCount}
                        </Badge>
                      )} */}
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </ScrollArea>
    </div>
  )
}
