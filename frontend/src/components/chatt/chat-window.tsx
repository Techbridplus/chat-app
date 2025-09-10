
// import { useChatStore } from "@/lib/store"
import { MessageList } from "./message-list"
import { EnhancedMessageInput } from "./enhanced-message-input"
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { Button } from "../../components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../components/ui/tooltip"
import { Phone, Video, MoreVertical } from "lucide-react"
// import { useToast } from "@/hooks/use-toast"
import { cn } from "../../lib/utils"
import {useChat} from '..//../hooks/useChat'
import type { User } from "../../types"
import type { UUID } from "crypto"

interface ChatWindowProps{
  user:User;
  // sendMessage:(message:string,activeConversationId:UUID) => void
}

export function ChatWindow({user}:ChatWindowProps) {

  const {activeConversationId,isLoading} = useChat()

  // console.log("messages :",messages)
//   const { activeChat, chats, users, currentUser } = useChatStore()
//   const { toast } = useToast()

  if (!activeConversationId) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center glass p-8 rounded-lg max-w-md animate-in fade-in-50 duration-500">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent mx-auto mb-4 flex items-center justify-center animate-pulse">
            <span className="text-2xl text-primary-foreground">💬</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">Welcome to ModernChat</h3>
          <p className="text-muted-foreground">Select a conversation from the sidebar to start chatting</p>
        </div>
      </div>
    )
  }

//   const chat = chats.find((c) => c.id === activeChat)
//   if (!chat) return null

//   const otherParticipant = chat.participants.find((id) => id !== currentUser?.id)
//   const user = users.find((u) => u.id === otherParticipant)

  const handleVoiceCall = () => {
    // toast({
    //   title: "Voice Call",
    //   description: `Calling ${user?.name}...`,
    // })
  }

  const handleVideoCall = () => {
    // toast({
    //   title: "Video Call",
    //   description: `Starting video call with ${user?.name}...`,
    // })
  }

  return (
    <TooltipProvider>
      <div className="flex-1 flex flex-col animate-in slide-in-from-right-2 duration-300">
        {/* Enhanced Chat Header */}
        <div className="glass-strong border-b border-border/50 p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Avatar className="h-10 w-10">
                <AvatarImage src={ "/placeholder.svg"} />
                <AvatarFallback className="bg-primary text-primary-foreground">{ "U"}</AvatarFallback>
              </Avatar>
              <div
                className={cn(
                  "absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background transition-all duration-200",
                //   user?.status === "online" && "bg-green-500 animate-pulse",
                //   user?.status === "away" && "bg-yellow-500",
                //   user?.status === "offline" && "bg-gray-500",
                )}
              />
            </div>
            <div>
              {/* <h3 className="font-semibold">{user?.name || "Unknown User"}</h3> */}
              <div className="flex items-center space-x-2">
                <Badge
                  variant="secondary"
                  className={cn(
                    "text-xs transition-colors duration-200",
                    // user?.status === "online" && "bg-green-500/20 text-green-700 dark:text-green-300",
                    // user?.status === "away" && "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300",
                    // user?.status === "offline" && "bg-gray-500/20 text-gray-700 dark:text-gray-300",
                  )}
                >
                  {/* {user?.status || "offline"} */}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={handleVoiceCall} className="glass hover:glass-strong">
                  <Phone className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Voice Call</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={handleVideoCall} className="glass hover:glass-strong">
                  <Video className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Video Call</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="glass hover:glass-strong">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>More Options</TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Messages */}
        <MessageList activeConversationId={activeConversationId}/>

        {/* Enhanced Message Input */}
        <EnhancedMessageInput 
        // sendMessage={sendMessage} 
        user={user} activeConversationId={activeConversationId} />
      </div>
    </TooltipProvider>
  )
}
