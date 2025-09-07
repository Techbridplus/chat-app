import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog"
import { Button } from "../../components/ui/button"
// import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
// import { Badge } from "../../components/ui/badge"
// import { ScrollArea } from "../../components/ui/scroll-area"
// import { useChatStore } from "@/lib/store"
import { UserProfileModal } from "./user-profile-modal"
import { Users, MessageCircle, MoreVertical } from "lucide-react"
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../components/ui/dropdown-menu"
// import { cn } from "../../lib/utils"

interface ContactsListProps {
  trigger?: React.ReactNode
}

export function ContactsList({ trigger }: ContactsListProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [showProfile, setShowProfile] = useState(false)
//   const { contacts, users, removeContact, startNewChat } = useChatStore()

//   const contactUsers = users.filter((user) => contacts.includes(user.id))

  const handleStartChat = (userId: string) => {
    // startNewChat(userId)
    setIsOpen(false)
  }

  const handleViewProfile = (user: any) => {
    setSelectedUser(user)
    setShowProfile(true)
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          {trigger || (
            <Button variant="outline" className="glass hover:glass-strong bg-transparent">
              <Users className="h-4 w-4 mr-2" />
              {/* Contacts ({contacts.length}) */}
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="glass-strong max-w-md">
          <DialogHeader>
            <DialogTitle>Your Contacts</DialogTitle>
          </DialogHeader>

          {/* <ScrollArea className="h-64">
            {contactUsers.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No contacts yet. Start by searching for users to add.
              </div>
            ) : (
              <div className="space-y-2">
                {contactUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-3 rounded-lg glass hover:glass-strong transition-all"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="bg-primary text-primary-foreground">{user.name[0]}</AvatarFallback>
                        </Avatar>
                        <div
                          className={cn(
                            "absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background",
                            user.status === "online" && "bg-green-500",
                            user.status === "away" && "bg-yellow-500",
                            user.status === "offline" && "bg-gray-500",
                          )}
                        />
                      </div>
                      <div>
                        <h4 className="font-medium">{user.name}</h4>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "text-xs",
                            user.status === "online" && "bg-green-500/20 text-green-700 dark:text-green-300",
                            user.status === "away" && "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300",
                            user.status === "offline" && "bg-gray-500/20 text-gray-700 dark:text-gray-300",
                          )}
                        >
                          {user.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1">
                      <Button size="icon" variant="ghost" onClick={() => handleStartChat(user.id)} className="h-8 w-8">
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="ghost" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="glass-strong">
                          <DropdownMenuItem onClick={() => handleViewProfile(user)}>View Profile</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => removeContact(user.id)} className="text-destructive">
                            Remove Contact
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea> */}
        </DialogContent>
      </Dialog>

      <UserProfileModal
        user={selectedUser}
        isOpen={showProfile}
        onClose={() => {
          setShowProfile(false)
          setSelectedUser(null)
        }}
      />
    </>
  )
}
