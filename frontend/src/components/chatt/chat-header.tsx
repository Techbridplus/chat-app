
import { Button } from "../../components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../components/ui/dropdown-menu"
import { LogOut, Settings, Moon, Sun, Search, Users } from "lucide-react"
// import { useTheme } from "next-themes"
import { UserSearch } from "../../components/user/user-search"
import { ContactsList } from "../../components/user/contacts-list"
import { UserProfileModal } from "../../components/user/user-profile-modal"
import { useState } from "react"


export function ChatHeader() {

  const [showProfile, setShowProfile] = useState(false)

  return (
    <>
      <header className="glass-strong border-b border-border/50 p-4 flex items-center justify-between relative z-20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">MC</span>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            ModernChat
          </h1>
        </div>

        <div className="flex items-center space-x-2">
          <UserSearch
            trigger={
              <Button variant="ghost" size="icon" className="glass hover:glass-strong">
                <Search className="h-4 w-4" />
              </Button>
            }
          />

          <ContactsList
            trigger={
              <Button variant="ghost" size="icon" className="glass hover:glass-strong">
                <Users className="h-4 w-4" />
              </Button>
            }
          />

          <Button
            variant="ghost"
            size="icon"
            // onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="glass hover:glass-strong"
          >
            {/* {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} */}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="glass hover:glass-strong p-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={""} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {"U"}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass-strong">
              <DropdownMenuItem onClick={() => setShowProfile(true)}>
                <Settings className="mr-2 h-4 w-4" />
                View Profile
              </DropdownMenuItem>
              <DropdownMenuItem 
            //   onClick={() => signOut({ callbackUrl: "/auth/signin" })}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <UserProfileModal
        // user={"currentUser"}
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
        isOwnProfile={true}
      />
    </>
  )
}
