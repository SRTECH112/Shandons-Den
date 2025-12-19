"use client"

import Link from "next/link"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, FileText } from "lucide-react"

export default function TermsPage() {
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
            <FileText className="w-12 h-12 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight m-0">Terms of Service</h1>
          </div>
          
          <p className="text-xl text-muted-foreground lead">
            By accessing Shandon&apos;s Den, you agree to these terms. Please read them carefully.
          </p>

          <hr className="border-white/10 my-8" />

          <h3>1. Acceptance of Terms</h3>
          <p>
            By accessing or using our platform, you confirm that you are at least 18 years old and have the legal capacity to enter into this agreement.
          </p>

          <h3>2. Prohibited Content</h3>
          <p>
            We have a zero-tolerance policy for illegal content. This includes, but is not limited to:
          </p>
          <ul>
            <li>Content depicting minors</li>
            <li>Non-consensual content</li>
            <li>Violence or hate speech</li>
          </ul>
          <p>
            Violation of these rules will result in immediate account termination and reporting to relevant authorities.
          </p>

          <h3>3. Intellectual Property</h3>
          <p>
            Creators retain full ownership of their content. By uploading content, you grant Shandon&apos;s Den a license to host and display the content on the platform.
          </p>

          <h3>4. Payments and Refunds</h3>
          <p>
            All payments are final. Refunds are only issued in cases of technical failure or fraud. Subscription cancellations must be made at least 24 hours before the renewal date.
          </p>

          <h3>5. Limitation of Liability</h3>
          <p>
            Shandon&apos;s Den is provided &quot;as is&quot;. We are not liable for any damages arising from your use of the platform.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
