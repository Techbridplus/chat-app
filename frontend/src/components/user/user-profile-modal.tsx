import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Label } from "../../components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { Separator } from "../../components/ui/separator"
// import { useChatStore, type User } from "@/lib/store"
import { MessageCircle, UserPlus, UserMinus, Shield, Edit2, Save, X } from "lucide-react"
import { cn } from "../../lib/utils"

interface UserProfileModalProps {
  // user: any | null
  isOpen: boolean
  onClose: () => void
  isOwnProfile?: boolean
}

export function UserProfileModal({  isOpen, onClose, isOwnProfile = false }: UserProfileModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({ name: "", email: "" })
//   const { contacts, blockedUsers, addContact, removeContact, blockUser, unblockUser, startNewChat, updateUserProfile } =useChatStore()

  // if (!user) return null
  const user = {
    "name":"",
    "email":"",
    "avatar":"",
    "status":"online"
  }

//   const isContact = contacts.includes(user.id)
//   const isBlocked = blockedUsers.includes(user.id)

  const handleEdit = () => {
    setEditForm({ name: user.name, email: user.email })
    setIsEditing(true)
  }

  const handleSave = () => {
    // updateUserProfile(user.id, editForm)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditForm({ name: "", email: "" })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-strong max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            {isOwnProfile ? "Your Profile" : "User Profile"}
            {isOwnProfile && !isEditing && (
              <Button variant="ghost" size="icon" onClick={handleEdit}>
                <Edit2 className="h-4 w-4" />
              </Button>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Avatar and Basic Info */}
          <div className="flex flex-col items-center space-y-4">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.avatar || "/placeholder.svg"} />
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">{user.name[0]}</AvatarFallback>
            </Avatar>

            {isEditing ? (
              <div className="w-full space-y-3">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="glass-strong"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="glass-strong"
                  />
                </div>
                <div className="flex space-x-2">
                  <Button onClick={handleSave} className="flex-1">
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button variant="outline" onClick={handleCancel} className="flex-1 bg-transparent">
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <h3 className="text-xl font-semibold">{user.name}</h3>
                <p className="text-muted-foreground">{user.email}</p>
                <Badge
                  variant="secondary"
                  className={cn(
                    "mt-2",
                    user.status === "online" && "bg-green-500/20 text-green-700 dark:text-green-300",
                    user.status === "away" && "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300",
                    user.status === "offline" && "bg-gray-500/20 text-gray-700 dark:text-gray-300",
                  )}
                >
                  {user.status}
                </Badge>
              </div>
            )}
          </div>

          {!isOwnProfile && !isEditing && (
            <>
              <Separator />

              {/* Action Buttons */}
              <div className="space-y-2">
                <Button
                  onClick={() => {
                    // startNewChat(user.id)
                    onClose()
                  }}
                  className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Send Message
                </Button>

                {/* {!isBlocked && (
                  <Button
                    variant="outline"
                    onClick={() => (isContact ? removeContact(user.id) : addContact(user.id))}
                    className="w-full glass hover:glass-strong"
                  >
                    {isContact ? (
                      <>
                        <UserMinus className="h-4 w-4 mr-2" />
                        Remove Contact
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4 mr-2" />
                        Add Contact
                      </>
                    )}
                  </Button>
                )} */}

                <Button
                  variant="destructive"
                //   onClick={() => (isBlocked ? unblockUser(user.id) : blockUser(user.id))}
                  className="w-full"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  {/* {isBlocked ? "Unblock User" : "Block User"} */}
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
