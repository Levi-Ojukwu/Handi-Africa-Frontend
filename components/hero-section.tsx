"use client"
import { Button } from "@/components/ui/button"
import { Search, MapPin } from "lucide-react"
import { useState } from "react"

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <section className="relative bg-white overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/50 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance text-foreground">
                Find Trusted Service Providers Near You
              </h1>
              <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
                Connect with vetted professionals for all your household and business needs. Same-day booking, secure
                payments, and verified reviews.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-3 bg-secondary/30 backdrop-blur-md p-6 rounded-2xl border border-secondary/50">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-3 border border-border">
                    <Search className="w-5 h-5 text-primary" />
                    <input
                      type="text"
                      placeholder="What service do you need?"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-3 border border-border">
                    <MapPin className="w-5 h-5 text-primary" />
                    <input
                      type="text"
                      placeholder="Your location"
                      className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                  Find Services
                </Button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 text-sm text-foreground/60">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Verified Providers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>

          <div className="hidden md:block animate-slide-in">
            <div className="relative h-96 bg-secondary/20 rounded-2xl overflow-hidden backdrop-blur-sm border border-secondary/50">
              <img
                src="/images/hero-profession.jpg"
                alt="Service provider at work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
