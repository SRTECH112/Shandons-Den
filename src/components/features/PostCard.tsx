"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, MessageCircle, Share2, DollarSign, Lock, Bookmark, Eye, EyeOff } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { TipModal } from "@/components/features/modals/TipModal"
import { SubscribeModal } from "@/components/features/modals/SubscribeModal"

interface PostProps {
  post: {
    id: string
    author: {
      name: string
      handle: string
      avatar: string
      isVerified: boolean
    }
    content: string
    image: string
    likes: number
    comments: number
    isLocked: boolean
    isNSFW?: boolean
    price: number
    postedAt: string
  }
}

export function PostCard({ post }: PostProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(!post.isLocked)
  const [isRevealed, setIsRevealed] = useState(!post.isNSFW)

  const handleUnlock = () => {
    // Fake unlock animation
    setTimeout(() => {
      setIsUnlocked(true)
      setIsRevealed(true)
    }, 500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="glass-card rounded-2xl overflow-hidden mb-6"
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 border border-white/10">
            <AvatarImage src={post.author.avatar} />
            <AvatarFallback>{post.author.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-1">
              <h3 className="font-semibold text-sm hover:text-primary transition-colors cursor-pointer">
                {post.author.name}
              </h3>
              {post.author.isVerified && (
                <span className="w-4 h-4 bg-primary text-white text-[10px] flex items-center justify-center rounded-full" title="Verified Creator">
                  ✓
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{post.author.handle} • {post.postedAt}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" aria-label="Post options">
          <span className="sr-only">Options</span>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-current rounded-full" />
            <div className="w-1 h-1 bg-current rounded-full" />
            <div className="w-1 h-1 bg-current rounded-full" />
          </div>
        </Button>
      </div>

      {/* Content */}
      <div className="px-4 pb-2">
        <p className="text-sm leading-relaxed text-foreground/90">{post.content}</p>
      </div>

      {/* Media */}
      <div className="relative aspect-4/5 bg-black/50 mt-2 overflow-hidden">
        <img 
          src={post.image} 
          alt="Post content"
          className={cn(
            "w-full h-full object-cover transition-all duration-700",
            (!isUnlocked || !isRevealed) && "blur-xl scale-110"
          )}
        />
        
        {/* Locked Overlay */}
        {!isUnlocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-4 p-6 glass rounded-2xl max-w-[80%]"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-primary glow-text-crimson">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Unlock Post</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Subscribe to {post.author.name} or pay once to view this exclusive content.
                </p>
              </div>
              
              <SubscribeModal creatorName={post.author.name}>
                <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:brightness-110 text-white font-bold mb-2">
                  Subscribe for Access
                </Button>
              </SubscribeModal>
              
              <Button 
                onClick={handleUnlock}
                variant="outline"
                className="w-full border-white/10 hover:bg-white/5"
              >
                Unlock for ${post.price}
              </Button>
            </motion.div>
          </div>
        )}

        {/* Sensitive Content Overlay (Simulated) */}
        {isUnlocked && !isRevealed && post.isNSFW && (
           <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md z-10 cursor-pointer" onClick={() => setIsRevealed(true)}>
             <div className="text-center p-4">
               <EyeOff className="w-10 h-10 mx-auto text-white/50 mb-2" />
               <p className="font-bold text-white">Sensitive Content</p>
               <p className="text-xs text-white/50">Click to reveal</p>
             </div>
           </div>
        )}
        
        {isUnlocked && isRevealed && post.isNSFW && (
           <button 
             onClick={() => setIsRevealed(false)}
             className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white/70 hover:text-white hover:bg-black/70 transition-all opacity-0 group-hover:opacity-100 z-10"
           >
             <Eye className="w-4 h-4" />
           </button>
        )}
      </div>

      {/* Actions */}
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={cn(
                "group flex items-center gap-1.5 transition-colors",
                isLiked ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
              aria-label={isLiked ? "Unlike post" : "Like post"}
            >
              <Heart className={cn("w-6 h-6 transition-transform group-active:scale-75", isLiked && "fill-current")} />
              <span className="text-sm font-medium">{post.likes + (isLiked ? 1 : 0)}</span>
            </button>
            
            <button 
              className="group flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Comment on post"
            >
              <MessageCircle className="w-6 h-6 group-active:scale-90 transition-transform" />
              <span className="text-sm font-medium">{post.comments}</span>
            </button>
            
            <TipModal creatorName={post.author.name}>
              <button 
                className="group flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
                aria-label="Send tip"
              >
                <DollarSign className="w-6 h-6 group-active:scale-90 transition-transform" />
                <span className="text-sm font-medium">Tip</span>
              </button>
            </TipModal>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsSaved(!isSaved)}
              className={cn(
                "transition-colors hover:text-foreground",
                isSaved ? "text-accent" : "text-muted-foreground"
              )}
              aria-label={isSaved ? "Remove from bookmarks" : "Bookmark post"}
            >
              <Bookmark className={cn("w-6 h-6", isSaved && "fill-current")} />
            </button>
            <button 
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Share post"
            >
              <Share2 className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
