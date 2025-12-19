"use client"

import { motion } from "framer-motion"
import { Plus } from "lucide-react"

interface StoryRailProps {
  stories: Array<{
    id: string
    user: string
    avatar: string
    isLive: boolean
  }>
}

export function StoryRail({ stories }: StoryRailProps) {
  return (
    <div className="w-full overflow-x-auto pb-4 pt-2 no-scrollbar">
      <div className="flex items-center gap-4 px-1">
        {/* User's Story Add Button */}
        <div className="flex flex-col items-center space-y-2 min-w-[72px]">
          <div className="relative w-16 h-16 rounded-full border-2 border-dashed border-muted flex items-center justify-center cursor-pointer hover:border-primary transition-colors group">
            <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            <div className="absolute inset-0 bg-primary/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="text-xs text-muted-foreground font-medium">Add Story</span>
        </div>

        {/* Stories */}
        {stories.map((story, i) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center space-y-2 min-w-[72px] cursor-pointer group"
          >
            <div className={`relative w-16 h-16 rounded-full p-[2px] ${story.isLive ? 'bg-linear-to-tr from-primary via-red-500 to-amber-500 animate-pulse' : 'bg-linear-to-tr from-primary/50 to-secondary/50'}`}>
              <div className="w-full h-full rounded-full border-2 border-black overflow-hidden">
                <img 
                  src={story.avatar} 
                  alt={story.user} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              {story.isLive && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-primary text-[8px] font-bold text-white rounded-full border border-black uppercase tracking-wider">
                  Live
                </div>
              )}
            </div>
            <span className="text-xs text-foreground/80 font-medium truncate w-16 text-center group-hover:text-primary transition-colors">
              {story.user}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
