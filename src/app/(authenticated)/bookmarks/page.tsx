"use client"

import { MOCK_POSTS } from "@/data/mock"
import { PostCard } from "@/components/features/PostCard"
import { Bookmark } from "lucide-react"

export default function BookmarksPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-primary/10 rounded-xl text-primary border border-primary/20">
          <Bookmark className="w-6 h-6 fill-current" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Saved Collection</h1>
          <p className="text-muted-foreground text-sm">Your personal stash of favorite content</p>
        </div>
      </div>

      <div className="space-y-6">
        {MOCK_POSTS.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}
