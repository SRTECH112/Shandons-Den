"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Grid, Image as ImageIcon, Lock, Play } from "lucide-react"
import { ProfileHeader } from "@/components/features/ProfileHeader"
import { PostCard } from "@/components/features/PostCard"
import { MOCK_POSTS } from "@/data/mock"
import { cn } from "@/lib/utils"

const USER_DATA = {
  name: "Entrepreneur 001",
  handle: "entrepreneur001",
  avatar: "https://github.com/shadcn.png",
  banner: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1200&q=80",
  bio: "Building empires by day, exploring fantasies by night. 🌙\nWelcome to my personal den.",
  location: "New York, NY",
  website: "entrepreneur.com",
  joinDate: "December 2024",
  stats: {
    posts: 42,
    likes: "12.5K",
    fans: "1.2K"
  },
  isVerified: true,
  isOwnProfile: true
}

const TABS = [
  { id: 'posts', label: 'Posts', icon: Grid },
  { id: 'media', label: 'Media', icon: ImageIcon },
  { id: 'locked', label: 'Locked', icon: Lock },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('posts')

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <ProfileHeader user={USER_DATA} />

      {/* Tabs */}
      <div className="flex items-center border-b border-white/10 mb-6 sticky top-16 bg-background/95 backdrop-blur-sm z-20">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium relative transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="px-4">
        {activeTab === 'posts' && (
          <div className="max-w-2xl mx-auto space-y-6">
            {MOCK_POSTS.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {activeTab === 'media' && (
          <div className="grid grid-cols-3 gap-1 md:gap-4">
             {[...Array(9)].map((_, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ delay: i * 0.05 }}
                 className="relative aspect-square group cursor-pointer overflow-hidden rounded-md bg-muted"
               >
                 <img 
                   src={`https://images.unsplash.com/photo-${1500000000000 + i}?w=400&h=400&q=80`}
                   alt="Media"
                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                   onError={(e) => {
                     // Fallback for random unsplash IDs that might fail
                     (e.target as HTMLImageElement).src = `https://picsum.photos/400/400?random=${i}`
                   }}
                 />
                 <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="w-8 h-8 text-white fill-current" />
                 </div>
               </motion.div>
             ))}
          </div>
        )}

        {activeTab === 'locked' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[...Array(8)].map((_, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ delay: i * 0.05 }}
                 className="relative aspect-3/4 group cursor-pointer overflow-hidden rounded-xl border border-white/5 bg-muted"
               >
                 <div className="absolute inset-0 bg-muted/20 backdrop-blur-xl z-10 flex flex-col items-center justify-center gap-2 p-4 text-center">
                   <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                     <Lock className="w-5 h-5 text-primary" />
                   </div>
                   <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Premium</span>
                 </div>
                 <img 
                   src={`https://picsum.photos/300/400?random=${i + 20}`}
                   alt="Locked"
                   className="w-full h-full object-cover opacity-30 blur-md"
                 />
               </motion.div>
             ))}
          </div>
        )}
      </div>
    </div>
  )
}
