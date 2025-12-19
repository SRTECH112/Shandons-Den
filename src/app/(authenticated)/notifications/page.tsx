"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bell, Heart, MessageCircle, DollarSign, UserPlus, Star } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    type: 'like',
    user: { name: 'Bella Rouge', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&q=80' },
    content: 'liked your post "Backstage secrets..."',
    time: '2m ago',
    read: false
  },
  {
    id: '2',
    type: 'tip',
    user: { name: 'Lux Vixen', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&q=80' },
    content: 'sent you a $50 tip! 💎',
    time: '15m ago',
    read: false
  },
  {
    id: '3',
    type: 'comment',
    user: { name: 'Scarlett Rose', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&q=80' },
    content: 'commented: "Absolutely stunning! 😍"',
    time: '1h ago',
    read: true
  },
  {
    id: '4',
    type: 'subscribe',
    user: { name: 'Midnight Mistress', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&q=80' },
    content: 'subscribed to your profile',
    time: '3h ago',
    read: true
  },
  {
    id: '5',
    type: 'system',
    content: 'Your post "Late night vibes" is trending! 🔥',
    time: '5h ago',
    read: true
  }
]

const NotificationIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'like': return <Heart className="w-4 h-4 text-red-500 fill-current" />
    case 'tip': return <DollarSign className="w-4 h-4 text-amber-400" />
    case 'comment': return <MessageCircle className="w-4 h-4 text-blue-400" />
    case 'subscribe': return <UserPlus className="w-4 h-4 text-purple-500" />
    case 'system': return <Star className="w-4 h-4 text-primary" />
    default: return <Bell className="w-4 h-4 text-muted-foreground" />
  }
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <button 
          onClick={markAllRead}
          className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
        >
          Mark all as read
        </button>
      </div>

      <div className="space-y-2">
        <AnimatePresence>
          {notifications.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => markAsRead(n.id)}
              className={cn(
                "group relative flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer hover:bg-white/5 border border-transparent",
                !n.read ? "bg-white/5 border-primary/20" : "opacity-80"
              )}
            >
              {!n.read && (
                <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-primary" />
              )}
              
              <div className="relative">
                {n.user ? (
                  <Avatar className="w-12 h-12 border border-white/10">
                    <AvatarImage src={n.user.avatar} />
                    <AvatarFallback>{n.user.name[0]}</AvatarFallback>
                  </Avatar>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-white/10">
                    <Bell className="w-6 h-6 text-primary" />
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-card border border-card flex items-center justify-center shadow-sm">
                  <NotificationIcon type={n.type} />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  {n.user && <span className="font-bold hover:text-primary transition-colors">{n.user.name}</span>}{" "}
                  <span className="text-muted-foreground">{n.content}</span>
                </p>
                <p className="text-xs text-muted-foreground/50 mt-1">{n.time}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
