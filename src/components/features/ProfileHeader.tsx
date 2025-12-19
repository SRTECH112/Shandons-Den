"use client"

import { motion } from "framer-motion"
import { MapPin, Link as LinkIcon, Calendar, Settings, Share2, Camera } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { SubscribeModal } from "@/components/features/modals/SubscribeModal"

interface ProfileHeaderProps {
  user: {
    name: string
    handle: string
    avatar: string
    banner: string
    bio: string
    location: string
    website: string
    joinDate: string
    stats: {
      posts: number
      likes: string
      fans: string
    }
    isVerified: boolean
    isOwnProfile?: boolean
  }
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <div className="relative mb-8">
      {/* Banner */}
      <div className="h-48 md:h-64 w-full overflow-hidden rounded-b-2xl relative group">
        <img 
          src={user.banner} 
          alt="Banner" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        {user.isOwnProfile && (
          <button className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="px-4 md:px-8 relative">
        <div className="flex flex-col md:flex-row items-start md:items-end -mt-16 md:-mt-20 mb-6 gap-6">
          {/* Avatar */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-background ring-4 ring-background overflow-hidden relative group">
              <Avatar className="w-full h-full">
                <AvatarImage src={user.avatar} className="object-cover" />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              {user.isOwnProfile && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <Camera className="w-8 h-8 text-white" />
                </div>
              )}
            </div>
            {user.isVerified && (
              <div className="absolute bottom-2 right-2 w-8 h-8 bg-primary text-white rounded-full border-4 border-background flex items-center justify-center" title="Verified Creator">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
              </div>
            )}
          </motion.div>

          {/* Actions (Desktop) */}
          <div className="flex-1 w-full md:w-auto flex flex-col md:flex-row justify-end gap-3 md:mb-4">
            {user.isOwnProfile ? (
              <>
                <Button variant="outline" className="rounded-full border-white/10 hover:bg-white/5">
                  <Settings className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-white/10 hover:bg-white/5" aria-label="Share profile">
                  <Share2 className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                 <Button variant="outline" size="icon" className="rounded-full border-white/10 hover:bg-white/5" aria-label="Share profile">
                  <Share2 className="w-4 h-4" />
                </Button>
                <SubscribeModal creatorName={user.name}>
                  <Button className="rounded-full bg-primary hover:bg-primary/90 text-white px-8">
                    Subscribe
                  </Button>
                </SubscribeModal>
              </>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-4 max-w-3xl">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              {user.name}
            </h1>
            <p className="text-muted-foreground">@{user.handle}</p>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 py-2 border-y border-white/5">
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">{user.stats.posts}</span>
              <span className="text-sm text-muted-foreground">Posts</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">{user.stats.likes}</span>
              <span className="text-sm text-muted-foreground">Likes</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">{user.stats.fans}</span>
              <span className="text-sm text-muted-foreground">Fans</span>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <p className="text-sm leading-relaxed whitespace-pre-line">
              {user.bio}
            </p>
            
            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-2">
              {user.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {user.location}
                </div>
              )}
              {user.website && (
                <div className="flex items-center gap-1">
                  <LinkIcon className="w-3 h-3" />
                  <a href={`https://${user.website}`} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                    {user.website}
                  </a>
                </div>
              )}
              {user.joinDate && (
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Joined {user.joinDate}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
