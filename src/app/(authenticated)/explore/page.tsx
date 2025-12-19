"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Flame, TrendingUp, Sparkles, Filter, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

const CATEGORIES = [
  "Recommended", "Trending", "Newest", "Live", "Audio", "VR"
]

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("Recommended")

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div className="relative max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search for creators, tags, or content..." 
            className="w-full h-14 bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl pl-12 pr-4 text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50 shadow-lg"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
        <Button variant="outline" size="sm" className="rounded-full border-white/10 gap-2 hover:bg-white/5 shrink-0">
          <Filter className="w-4 h-4" /> Filters
        </Button>
        <div className="w-px h-6 bg-white/10 mx-2 shrink-0" />
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
              activeCategory === cat 
                ? "bg-primary text-white shadow-[0_0_15px_rgba(153,0,0,0.5)]" 
                : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="masonry-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...Array(20)].map((_, i) => {
          const isLocked = i % 3 === 0
          const height = [300, 400, 250, 350][i % 4]
          
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "50px" }}
              transition={{ delay: (i % 4) * 0.1 }}
              className="relative group rounded-xl overflow-hidden mb-4 bg-muted border border-white/5 cursor-pointer"
              style={{ height: `${height}px` }}
            >
              <img 
                src={`https://images.unsplash.com/photo-${1500000000000 + i * 123}?w=500&q=80`}
                alt="Explore content"
                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${isLocked ? 'blur-xl scale-110 opacity-60' : ''}`}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/400/${height}?random=${i}`
                }}
              />
              
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <div className="flex items-center gap-2 mb-1">
                   <div className="w-6 h-6 rounded-full bg-white/20">
                     <img src={`https://i.pravatar.cc/150?u=${i}`} className="w-full h-full rounded-full object-cover" alt="User" />
                   </div>
                   <span className="text-xs font-semibold text-white">Creator_{i}</span>
                </div>
                <p className="text-xs text-white/70 line-clamp-2">Exclusive content behind the scenes...</p>
              </div>

              {isLocked && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-10">
                   <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-primary">
                     <Lock className="w-5 h-5" />
                   </div>
                   <span className="text-xs font-bold text-white/80 uppercase tracking-widest bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
                     Premium
                   </span>
                 </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
