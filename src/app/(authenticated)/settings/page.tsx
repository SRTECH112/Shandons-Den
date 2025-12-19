"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { User, Bell, Lock, CreditCard, HelpCircle, LogOut, ChevronRight, Shield, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"

interface SettingItem {
  icon: any
  label: string
  href: string
  toggle?: boolean
  danger?: boolean
}

interface Section {
  title: string
  items: SettingItem[]
}

const SECTIONS: Section[] = [
  {
    title: "Account",
    items: [
      { icon: User, label: "Profile Information", href: "#" },
      { icon: Lock, label: "Password & Security", href: "#" },
      { icon: CreditCard, label: "Payment Methods", href: "#" },
    ]
  },
  {
    title: "Preferences",
    items: [
      { icon: Bell, label: "Notifications", href: "#", toggle: true },
      { icon: Shield, label: "Privacy Mode", href: "#", toggle: false },
      { icon: Smartphone, label: "Device Management", href: "#" },
    ]
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help Center", href: "#" },
      { icon: LogOut, label: "Log Out", href: "#", danger: true },
    ]
  }
]

export default function SettingsPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-20">
      <h1 className="text-3xl font-bold">Settings</h1>

      <div className="flex items-center gap-4 p-6 glass-card rounded-2xl">
        <Avatar className="w-16 h-16 border-2 border-primary/20">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>EN</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-lg font-bold">Entrepreneur 001</h2>
          <p className="text-sm text-muted-foreground">vip@shandonsden.com</p>
          <div className="flex gap-2 mt-2">
            <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/20">
              Premium
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white/5 text-muted-foreground text-[10px] font-bold uppercase tracking-wider border border-white/5">
              Verified
            </span>
          </div>
        </div>
        <Button variant="outline" className="ml-auto border-white/10 hover:bg-white/5">
          Edit
        </Button>
      </div>

      <div className="space-y-6">
        {SECTIONS.map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="space-y-3"
          >
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider pl-2">
              {section.title}
            </h3>
            <div className="glass-card rounded-xl overflow-hidden divide-y divide-white/5">
              {section.items.map((item, j) => (
                <div 
                  key={item.label}
                  className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-white/5 ${item.danger ? 'text-red-500' : 'text-foreground'}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className={`font-medium ${item.danger ? 'text-red-500' : 'text-foreground'}`}>
                      {item.label}
                    </span>
                  </div>
                  
                  {item.toggle !== undefined ? (
                    <Switch defaultChecked={item.toggle} />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
