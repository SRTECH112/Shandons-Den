"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-black">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-b from-black via-transparent to-black z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] z-10" />
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-30 blur-sm scale-105"
        >
          {/* Using a dark abstract video placeholder since we don't have real assets */}
          <source src="https://assets.mixkit.co/videos/preview/mixkit-black-and-white-abstract-lines-1222-large.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="absolute top-8 left-8 z-20">
        <Link href="/" className="block">
           <h1 className="text-2xl font-bold tracking-tighter glow-text-crimson">
              SHANDON<span className="text-primary">&apos;</span>S DEN
            </h1>
        </Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-20 w-full max-w-md p-4"
      >
        {children}
      </motion.div>
    </div>
  )
}
