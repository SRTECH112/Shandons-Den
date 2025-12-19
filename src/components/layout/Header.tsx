"use client"

import { Search, Menu } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Header() {
  const { toggleSidebar } = useAppStore()

  return (
    <header className="sticky top-0 z-30 w-full h-16 glass border-b border-white/5 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 -ml-2 text-muted-foreground hover:text-foreground"
          aria-label="Open sidebar"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="relative hidden md:block w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search creators, posts, or tags..." 
            className="w-full h-10 bg-muted/50 border border-white/5 rounded-full pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col items-end">
          <span className="text-sm font-medium text-foreground">Entrepreneur 001</span>
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Premium Member</span>
        </div>
        <div className="h-10 w-10 rounded-full bg-linear-to-tr from-primary to-secondary p-0.5">
          <div className="h-full w-full rounded-full bg-black overflow-hidden relative">
            <img 
              src="https://github.com/shadcn.png" 
              alt="User" 
              className="h-full w-full object-cover opacity-90 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
