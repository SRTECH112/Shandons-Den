"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Mail, MessageSquare } from "lucide-react"

const FAQS = [
  {
    question: "How do I become a creator?",
    answer: "To become a creator on Shandon's Den, you must apply through our exclusive vetting process. We look for high-quality content and a strong entrepreneurial spirit. Click 'Apply' on the registration page to start."
  },
  {
    question: "Is my payment information secure?",
    answer: "Absolutely. We use bank-level encryption (AES-256) and do not store your raw credit card details. All transactions are processed through secure, anonymous payment gateways."
  },
  {
    question: "Can I remain anonymous?",
    answer: "Yes. We offer a 'Shadow Creator' mode that masks your identity, blurs metadata, and allows you to operate under a pseudonym with complete privacy."
  },
  {
    question: "What is the refund policy?",
    answer: "Due to the nature of digital content, all sales are final. However, if you experience technical issues or believe a creator has violated our terms, please contact support immediately."
  },
  {
    question: "How do payouts work?",
    answer: "Creators receive payouts weekly via direct deposit, crypto, or wire transfer. The minimum payout threshold is $100."
  }
]

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <header className="p-6 border-b border-white/10">
        <div className="container mx-auto flex items-center justify-between">
           <Link href="/" className="text-2xl font-bold tracking-tighter glow-text-crimson">
              SHANDON<span className="text-primary">&apos;</span>S DEN
            </Link>
            <Link href="/">
              <Button variant="ghost" className="text-muted-foreground hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
              </Button>
            </Link>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-16 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Support Center</h1>
            <p className="text-xl text-muted-foreground">
              How can we help you today?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors cursor-pointer group">
              <Mail className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-bold mb-2">Email Support</h3>
              <p className="text-sm text-muted-foreground">Get a response within 24 hours.</p>
            </div>
             <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors cursor-pointer group">
              <MessageSquare className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-bold mb-2">Live Chat</h3>
              <p className="text-sm text-muted-foreground">Available 9AM - 9PM EST for VIPs.</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-white/10">
                  <AccordionTrigger className="text-left hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}
