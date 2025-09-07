
// import { useChatStore } from "@/lib/store"
import { Badge } from "../../components/ui/badge"

export function OnlineStatus() {
//   const { users, currentUser } = useChatStore()

//   const onlineUsers = users.filter((u) => u.id !== currentUser?.id && u.status === "online")
//   const awayUsers = users.filter((u) => u.id !== currentUser?.id && u.status === "away")

//   if (onlineUsers.length === 0 && awayUsers.length === 0) return null

  return (
    <div className="p-4 border-b border-border/50">
      <div className="flex flex-wrap gap-2">
        {/* {onlineUsers.length > 0 && (
          <Badge variant="secondary" className="bg-green-500/20 text-green-700 dark:text-green-300 animate-pulse">
            {onlineUsers.length} online
          </Badge>
        )} */}
        {/* {awayUsers.length > 0 && (
          <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-700 dark:text-yellow-300">
            {awayUsers.length} away
          </Badge>
        )} */}
      </div>
    </div>
  )
}
