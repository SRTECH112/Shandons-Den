"use client"

import { useState } from "react"
import { DollarSign, Sparkles } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function TipModal({ children, creatorName }: { children: React.ReactNode, creatorName: string }) {
  const [amount, setAmount] = useState<string>("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [open, setOpen] = useState(false)

  const PRESET_AMOUNTS = ["5", "10", "20", "50", "100"]

  const handleTip = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setOpen(false)
      setAmount("")
    }, 1500)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-xs glass-card border-white/10">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center justify-center gap-2 text-center">
            <DollarSign className="w-6 h-6 text-amber-400" /> 
            <span>Tip {creatorName}</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {PRESET_AMOUNTS.map((val) => (
              <button
                key={val}
                onClick={() => setAmount(val)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-bold border transition-all",
                  amount === val 
                    ? "bg-amber-400 text-black border-amber-400 scale-110 shadow-[0_0_15px_rgba(251,191,36,0.5)]" 
                    : "bg-white/5 border-white/10 hover:bg-white/10"
                )}
              >
                ${val}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <Label className="text-center block text-xs uppercase tracking-wider text-muted-foreground">Custom Amount</Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-amber-400">$</span>
              <Input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00" 
                className="pl-8 text-center text-2xl font-bold bg-black/50 border-white/10 h-14 focus-visible:ring-amber-400/50" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Message (Optional)</Label>
            <Input placeholder="Send some love..." className="bg-black/50 border-white/10" />
          </div>

          <Button 
            onClick={handleTip} 
            disabled={!amount || isProcessing}
            className="w-full bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-black font-bold h-12 text-lg shadow-[0_0_20px_rgba(251,191,36,0.3)]"
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 animate-spin" /> Processing...
              </span>
            ) : (
              `Send $${amount || "0.00"} Tip`
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
