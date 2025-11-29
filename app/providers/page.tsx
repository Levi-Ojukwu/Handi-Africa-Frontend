"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProviderForm } from "@/components/provider-form"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function BecomeProviderPage() {
  const router = useRouter()
  const [isComplete, setIsComplete] = useState(false)

  const handleSuccess = () => {
    setIsComplete(true)
    setTimeout(() => {
      router.push("/services")
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {isComplete ? (
            <div className="text-center space-y-8 py-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/20 rounded-full">
                <CheckCircle2 className="w-10 h-10 text-accent" />
              </div>
              <div className="space-y-4">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">Registration Submitted!</h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Thank you for applying. Our team will review your application and get back to you within 24 hours.
                </p>
              </div>
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link href="/services">Browse Services</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-12">
              <div className="text-center space-y-4">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">Become a Service Provider</h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Join Handi-Africa and grow your business. Reach thousands of customers looking for your services.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center bg-secondary/50 rounded-2xl p-8 md:p-12">
                <div className="order-2 md:order-1">
                  <Image
                    src="/images/provider-booking-2.jpg"
                    alt="Provider success story"
                    width={400}
                    height={400}
                    className="rounded-xl object-cover w-full h-[350px]"
                  />
                </div>
                <div className="order-1 md:order-2 space-y-6">
                  <div className="space-y-4">
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground">Why Join Us?</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Grow your customer base instantly and manage all your bookings in one place. With Handi-Africa,
                      you get verified leads, secure payments, and the support you need to scale your business.
                    </p>
                  </div>
                  <ul className="space-y-3">
                    {[
                      "Access to thousands of customers",
                      "Instant booking notifications",
                      "Secure payment processing",
                      "Professional profile management",
                    ].map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <span className="text-accent text-xl font-bold">✓</span>
                        <span className="text-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { icon: "✓", title: "Easy Registration", desc: "Quick and simple signup process" },
                  { icon: "💼", title: "Grow Your Business", desc: "Reach more customers daily" },
                  { icon: "🔒", title: "Secure Payments", desc: "Safe transactions guaranteed" },
                ].map((benefit, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-3xl mb-2">{benefit.icon}</div>
                    <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-card border border-border rounded-2xl p-8">
                <ProviderForm onSuccess={handleSuccess} />
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
