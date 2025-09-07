"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
// import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
// import { Badge } from "../../components/ui/badge"
// import { ScrollArea } from "../../components/ui/scroll-area"
// import { useChatStore } from "@/lib/store"
import { Search, UserPlus, MessageCircle } from "lucide-react"
// import { cn } from "../../lib/utils"

interface UserSearchProps {
  trigger?: React.ReactNode
}

export function UserSearch({ trigger }: UserSearchProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
//   const { userSearchResults, contacts, searchUsers, addContact, startNewChat } = useChatStore()

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    // if (query.trim()) {
    //   searchUsers(query)
    // }
  }

  const handleStartChat = (userId: string) => {
    // startNewChat(userId)
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className="glass hover:glass-strong bg-transparent">
            <Search className="h-4 w-4 mr-2" />
            Find Users
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glass-strong max-w-md">
        <DialogHeader>
          <DialogTitle>Find Users</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10 glass-strong"
            />
          </div>

          {/* <ScrollArea className="h-64">
            {searchQuery && userSearchResults.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No users found matching "{searchQuery}"</div>
            ) : (
              <div className="space-y-2">
                {userSearchResults.map((user) => {
                  const isContact = contacts.includes(user.id)

                  return (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-3 rounded-lg glass hover:glass-strong transition-all"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              {user.name[0]}
                            </AvatarFallback>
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
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          {isContact && (
                            <Badge variant="secondary" className="text-xs mt-1">
                              Contact
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex space-x-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleStartChat(user.id)}
                          className="h-8 w-8"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </Button>
                        {!isContact && (
                          <Button size="icon" variant="ghost" onClick={() => addContact(user.id)} className="h-8 w-8">
                            <UserPlus className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </ScrollArea> */}
        </div>
      </DialogContent>
    </Dialog>
  )
}
