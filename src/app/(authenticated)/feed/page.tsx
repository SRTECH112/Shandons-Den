"use client"

import { MOCK_POSTS } from "@/data/mock"
import { PostCard } from "@/components/features/PostCard"
import { motion } from "framer-motion"

export default function FeedPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Feed */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold tracking-tight">Latest Updates</h2>
          <div className="flex gap-2 text-sm text-muted-foreground">
            <button className="text-primary font-medium">All</button>
            <button className="hover:text-foreground transition-colors">Following</button>
            <button className="hover:text-foreground transition-colors">Live</button>
          </div>
        </div>

        <div className="space-y-6">
          {MOCK_POSTS.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center py-8"
          >
            <p className="text-muted-foreground text-sm">You&apos;re all caught up!</p>
            <button className="mt-4 text-primary text-sm hover:underline">Explore more creators</button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
