"use client"

import { DashboardCharts, DashboardStats } from "@/components/features/Dashboard"
import { Button } from "@/components/ui/button"
import { Upload, Crown } from "lucide-react"
import { UploadModal } from "@/components/features/modals/UploadModal"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Creator Dashboard</h1>
          <p className="text-muted-foreground">Manage your content, analytics, and earnings.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button className="bg-linear-to-r from-amber-500 to-yellow-600 text-black font-bold hover:brightness-110 border-0">
             <Crown className="w-4 h-4 mr-2" /> Upgrade Tier
           </Button>
           <UploadModal>
             <Button variant="default">
               <Upload className="w-4 h-4 mr-2" /> New Post
             </Button>
           </UploadModal>
        </div>
      </div>

      <DashboardStats />
      
      <DashboardCharts />

      {/* AI Insights Stub */}
      <div className="p-6 rounded-2xl border border-primary/20 bg-primary/5">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2 glow-text-crimson">
          ✨ AI Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-black/40 border border-white/5">
            <p className="text-xs text-muted-foreground uppercase font-bold mb-2">Best Time to Post</p>
            <p className="font-medium">Friday, 8:00 PM EST</p>
            <p className="text-xs text-green-500 mt-1">+24% Engagement Predicted</p>
          </div>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5">
             <p className="text-xs text-muted-foreground uppercase font-bold mb-2">Content Gap</p>
             <p className="font-medium">Try creating short-form video</p>
             <p className="text-xs text-amber-500 mt-1">High demand, low supply</p>
          </div>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5">
             <p className="text-xs text-muted-foreground uppercase font-bold mb-2">Subscriber Risk</p>
             <p className="font-medium">Low Churn</p>
             <p className="text-xs text-muted-foreground mt-1">Retention is 98% this month</p>
          </div>
        </div>
      </div>
    </div>
  )
}
