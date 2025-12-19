"use client"

import { Sidebar } from "@/components/layout/Sidebar"
import { Header } from "@/components/layout/Header"
import { useAppStore } from "@/store/useAppStore"
import { cn } from "@/lib/utils"

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isSidebarOpen } = useAppStore()

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      <div className={cn(
        "transition-all duration-300 ease-in-out",
        "lg:pl-64"
      )}>
        <Header />
        <main className="p-4 lg:p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  )
}
