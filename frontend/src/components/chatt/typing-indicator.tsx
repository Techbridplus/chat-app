"use client"

// import { useChatStore } from "@/lib/store"
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"

interface TypingIndicatorProps {
  chatId: string
}

export function TypingIndicator({ chatId }: TypingIndicatorProps) {
//   const { chats, users, currentUser, isTyping } = useChatStore()

//   const chat = chats.find((c) => c.id === chatId)
//   if (!chat) return null

//   const typingUsers = chat.participants
//     .filter((id) => id !== currentUser?.id && isTyping[id])
//     .map((id) => users.find((u) => u.id === id))
//     .filter(Boolean)

//   if (typingUsers.length === 0) return null

  return (
    <div className="flex items-center space-x-2 px-4 py-2 animate-in slide-in-from-bottom-2">
      <Avatar className="h-6 w-6">
        <AvatarImage src={"/placeholder.svg"} />
        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
          {/* {typingUsers[0]?.name?.[0] || "U"} */}
        </AvatarFallback>
      </Avatar>
      <div className="glass px-3 py-2 rounded-2xl rounded-bl-md">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <div
            className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <div
            className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  )
}
