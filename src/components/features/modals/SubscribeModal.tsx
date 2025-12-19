"use client"

import { useState } from "react"
import { Check, Crown, Star, Zap } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SubscribeModal({ children, creatorName }: { children: React.ReactNode, creatorName: string }) {
  const [selectedTier, setSelectedTier] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [open, setOpen] = useState(false)

  const TIERS = [
    {
      id: "silver",
      name: "Silver",
      price: "9.99",
      icon: Star,
      color: "text-gray-300",
      features: ["Access to public feed", "Comment on posts", "Basic DM access"]
    },
    {
      id: "gold",
      name: "Gold",
      price: "24.99",
      icon: Zap,
      color: "text-amber-400",
      features: ["All Silver features", "Full media gallery access", "Priority DM response", "Exclusive weekly streams"],
      popular: true
    },
    {
      id: "platinum",
      name: "Platinum",
      price: "99.99",
      icon: Crown,
      color: "text-purple-400",
      features: ["All Gold features", "Custom content requests", "1-on-1 Video calls", "VIP Badge"]
    }
  ]

  const handleSubscribe = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setOpen(false)
    }, 2000)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl glass-card border-white/10 p-0 overflow-hidden">
        <div className="p-6 pb-0">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">
              Subscribe to <span className="text-primary">{creatorName}</span>
            </DialogTitle>
            <p className="text-center text-muted-foreground">Choose your level of access</p>
          </DialogHeader>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 pt-8">
          {TIERS.map((tier) => (
            <div 
              key={tier.id}
              onClick={() => setSelectedTier(tier.id)}
              className={cn(
                "relative p-4 rounded-xl border transition-all cursor-pointer flex flex-col h-full",
                selectedTier === tier.id 
                  ? "bg-white/10 border-primary shadow-[0_0_20px_rgba(153,0,0,0.3)] scale-105 z-10" 
                  : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-gradient-to-r from-amber-400 to-amber-600 text-black text-[10px] font-bold uppercase tracking-wider rounded-full">
                  Best Value
                </div>
              )}
              
              <div className="text-center mb-4">
                <tier.icon className={cn("w-8 h-8 mx-auto mb-2", tier.color)} />
                <h3 className="font-bold text-lg">{tier.name}</h3>
                <div className="flex items-baseline justify-center gap-0.5 mt-1">
                  <span className="text-2xl font-bold">${tier.price}</span>
                  <span className="text-xs text-muted-foreground">/mo</span>
                </div>
              </div>

              <ul className="space-y-2 mb-6 flex-1">
                {tier.features.map((feature, i) => (
                  <li key={i} className="text-xs flex items-start gap-2 text-muted-foreground">
                    <Check className="w-3 h-3 text-green-500 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className={cn(
                "w-4 h-4 rounded-full border border-white/20 mx-auto flex items-center justify-center transition-colors",
                selectedTier === tier.id ? "bg-primary border-primary" : ""
              )}>
                {selectedTier === tier.id && <Check className="w-3 h-3 text-white" />}
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 pt-0">
          <Button 
            onClick={handleSubscribe} 
            disabled={!selectedTier || isProcessing}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12"
          >
            {isProcessing ? "Processing Payment..." : "Continue to Checkout"}
          </Button>
          <p className="text-center text-[10px] text-muted-foreground mt-3">
            Secure 256-bit SSL encrypted payment. Cancel anytime.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
