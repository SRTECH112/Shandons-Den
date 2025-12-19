"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Loader2, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function RegisterPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState(1)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Fake registration delay
    setTimeout(() => {
      setIsLoading(false)
      router.push("/feed")
    }, 2000)
  }

  return (
    <Card className="glass-card border-white/10 shadow-[0_0_50px_-12px_rgba(153,0,0,0.3)]">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">
          {step === 1 ? "Apply for Membership" : "Complete Profile"}
        </CardTitle>
        <CardDescription className="text-center">
          {step === 1 ? "Join the exclusive community of entrepreneurs" : "Tell us a bit about yourself"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleRegister} className="space-y-4">
          {step === 1 ? (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="vip@shandonsden.com" 
                  required 
                  className="bg-black/50 border-white/10 focus-visible:ring-primary/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  className="bg-black/50 border-white/10 focus-visible:ring-primary/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input 
                  id="confirm-password" 
                  type="password" 
                  required 
                  className="bg-black/50 border-white/10 focus-visible:ring-primary/50"
                />
              </div>
              <Button 
                type="button"
                onClick={() => setStep(2)}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold" 
              >
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          ) : (
             <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input 
                  id="username" 
                  type="text" 
                  placeholder="@entrepreneur" 
                  required 
                  className="bg-black/50 border-white/10 focus-visible:ring-primary/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input 
                  id="dob" 
                  type="date" 
                  required 
                  className="bg-black/50 border-white/10 focus-visible:ring-primary/50"
                />
                <p className="text-[10px] text-muted-foreground">Must be 18+ to join.</p>
              </div>
              <div className="flex items-start space-x-2 pt-2">
                 <div className="w-4 h-4 mt-0.5 rounded border border-white/20 bg-black/50 flex items-center justify-center">
                   <Check className="w-3 h-3 text-primary opacity-100" />
                 </div>
                 <p className="text-xs text-muted-foreground">
                   I agree to the <span className="text-primary">Terms of Service</span> and <span className="text-primary">Privacy Policy</span>.
                 </p>
              </div>
              <div className="flex gap-3">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="flex-1 border-white/10 hover:bg-white/5" 
                >
                  Back
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    "Complete Access"
                  )}
                </Button>
              </div>
            </motion.div>
          )}
        </form>
      </CardContent>
      <CardFooter>
        <div className="text-center text-sm text-muted-foreground w-full">
          Already a member?{" "}
          <Link href="/login" className="text-primary hover:underline font-medium">
            Sign In
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}
