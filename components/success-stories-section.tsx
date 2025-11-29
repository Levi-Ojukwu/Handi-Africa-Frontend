"use client"

import Image from "next/image"
import { Star } from "lucide-react"

export function SuccessStoriesSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Image */}
          <div className="relative h-96 md:h-full min-h-96 rounded-lg overflow-hidden shadow-lg animate-fade-in">
            <Image
              src="/images/provider-booking-2.jpg"
              alt="Satisfied customer using Handi-Africa platform"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Right: Content */}
          <div className="space-y-6 animate-slide-in-right">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                Real Results from Real Customers
              </h2>
              <p className="text-lg text-muted-foreground">
                Join thousands of satisfied customers who have found trusted professionals through Handi-Africa
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  rating: 5,
                  text: "Found an amazing electrician within hours. Professional, reliable, and affordable!",
                  author: "Amara K.",
                },
                {
                  rating: 5,
                  text: "The platform makes it so easy to compare providers and book services. Highly recommend!",
                  author: "Chioma O.",
                },
                {
                  rating: 5,
                  text: "Best experience with home services. Fast booking, quality work, great communication.",
                  author: "Zainab M.",
                },
              ].map((review, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-background border border-border">
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground text-sm font-medium mb-1">"{review.text}"</p>
                  <p className="text-xs text-muted-foreground">— {review.author}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 flex gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">50K+</p>
                <p className="text-sm text-muted-foreground">Bookings Completed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">4.8★</p>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Verified Pros</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
