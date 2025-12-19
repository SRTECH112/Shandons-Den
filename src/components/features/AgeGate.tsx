"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ShieldCheck, AlertTriangle } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { cn } from "@/lib/utils"

export function AgeGate() {
  const { isAgeVerified, verifyAge } = useAppStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || isAgeVerified) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4"
      >
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 pointer-events-none" />
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
          className="relative max-w-md w-full glass-card p-8 rounded-2xl border border-primary/20 shadow-[0_0_50px_-12px_rgba(153,0,0,0.5)]"
        >
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
              <ShieldCheck className="w-16 h-16 text-primary relative z-10" />
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter glow-text-crimson">
                RESTRICTED ACCESS
              </h1>
              <p className="text-muted-foreground text-sm uppercase tracking-widest font-mono">
                Shandon&apos;s Den
              </p>
            </div>

            <div className="p-4 bg-primary/5 border border-primary/10 rounded-lg flex gap-3 text-left">
              <AlertTriangle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground">
                This website contains age-restricted materials. By entering, you affirm that you are at least 18 years of age or the age of majority in the jurisdiction you are accessing the website from.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full pt-4">
              <button
                onClick={() => window.location.href = 'https://google.com'}
                className="px-4 py-3 rounded-xl border border-muted hover:bg-muted/50 transition-colors text-sm font-medium text-muted-foreground"
              >
                I am under 18
              </button>
              <button
                onClick={verifyAge}
                className="group relative px-4 py-3 rounded-xl bg-primary text-white text-sm font-bold tracking-wide overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-red-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  ENTER DEN
                  <span className="text-xs opacity-70">18+</span>
                </span>
              </button>
            </div>
            
            <p className="text-[10px] text-muted-foreground/50">
              By entering you agree to our Terms of Service & Privacy Policy.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
