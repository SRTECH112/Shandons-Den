"use client"

import Link from "next/link"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Shield } from "lucide-react"

export default function PrivacyPage() {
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

      <main className="flex-1 container mx-auto px-4 py-16 max-w-4xl">
        <div className="prose prose-invert prose-lg max-w-none">
          <div className="flex items-center gap-4 mb-8">
            <Shield className="w-12 h-12 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight m-0">Privacy Policy</h1>
          </div>
          
          <p className="text-xl text-muted-foreground lead">
            Your privacy is our ultimate priority. Shandon&apos;s Den is built on the principles of discretion, security, and anonymity.
          </p>

          <hr className="border-white/10 my-8" />

          <h3>1. Data Collection</h3>
          <p>
            We collect only the minimum amount of data necessary to provide our services. This includes:
          </p>
          <ul>
            <li>Account credentials (encrypted)</li>
            <li>Transaction history (anonymized)</li>
            <li>Usage data for analytics (aggregated)</li>
          </ul>

          <h3>2. User Anonymity</h3>
          <p>
            We offer advanced privacy features for both creators and users. Our &quot;Shadow Mode&quot; ensures that your activity remains private. We do not sell your personal data to third parties.
          </p>

          <h3>3. Content Security</h3>
          <p>
            All content uploaded to the platform is encrypted at rest and in transit. We employ digital watermarking to prevent unauthorized redistribution of exclusive content.
          </p>

          <h3>4. Age Verification</h3>
          <p>
            We strictly enforce age verification to comply with international laws. We use a third-party, privacy-preserving verification system that deletes your ID data immediately after verification.
          </p>

          <h3>5. Contact Us</h3>
          <p>
            If you have any questions about our privacy practices, please contact our Data Protection Officer at privacy@shandonsden.com.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
