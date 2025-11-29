"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { mockServices } from "@/lib/mock-data"
import { Star, Clock, MessageCircle } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const [showBookingModal, setShowBookingModal] = useState(false)

  const service = mockServices.find((s) => s.id === params.id)

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-foreground">Service not found</h1>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/services">Back to Services</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-8 md:py-12">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/services" className="text-primary hover:text-primary/80 text-sm font-medium mb-8 inline-block">
            ← Back to Services
          </Link>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div className="rounded-xl overflow-hidden h-96">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.name}</h1>
                  <p className="text-lg text-muted-foreground leading-relaxed">{service.description}</p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                  <h2 className="font-semibold text-foreground">About the Provider</h2>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-2xl font-bold text-accent">
                      {service.providerName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{service.providerName}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-accent text-accent" />
                          <span>
                            {service.rating} ({service.reviewCount} reviews)
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>Responds in {service.responseTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-1">Duration</h4>
                    <p className="text-lg font-semibold text-foreground">{service.duration}</p>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-1">Response Time</h4>
                    <p className="text-lg font-semibold text-foreground">{service.responseTime}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="font-semibold text-foreground">What's Included</h2>
                  <ul className="space-y-2">
                    {[
                      "Professional assessment and diagnostics",
                      "Quality workmanship with guarantee",
                      "Transparent pricing with no hidden costs",
                      "24/7 customer support",
                    ].map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 rounded-full bg-accent" />
                        </div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="md:col-span-1">
              <div className="sticky top-20 space-y-4">
                <div className="bg-card border border-border rounded-xl p-6 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-muted-foreground mb-2">Price</h3>
                    <div className="text-4xl font-bold text-primary">₦{service.basePrice.toLocaleString()}</div>
                    <p className="text-sm text-muted-foreground mt-1">base price</p>
                  </div>

                  <div className="space-y-3 py-4 border-y border-border">
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span>
                        {service.rating} Rating ({service.reviewCount})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration} duration</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <MessageCircle className="w-4 h-4" />
                      <span>Responds in {service.responseTime}</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      if (!isAuthenticated) {
                        router.push("/login")
                      } else {
                        setShowBookingModal(true)
                      }
                    }}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12"
                  >
                    Book Now
                  </Button>

                  <div className="bg-secondary/50 rounded-lg p-4 space-y-2">
                    <p className="text-xs font-semibold text-muted-foreground uppercase">Peace of Mind</p>
                    <p className="text-sm text-muted-foreground">Secure payment & money-back guarantee</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {showBookingModal && <BookingModal service={service} onClose={() => setShowBookingModal(false)} />}
        </div>
      </main>

      <Footer />
    </div>
  )
}

function BookingModal({
  service,
  onClose,
}: {
  service: (typeof mockServices)[0]
  onClose: () => void
}) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    notes: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBookingData((prev) => ({ ...prev, date: e.target.value }))
  }

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBookingData((prev) => ({ ...prev, time: e.target.value }))
  }

  const handleBooking = async () => {
    setIsSubmitting(true)
    try {
      // TODO: Replace with actual booking API call
      console.log("Booking:", { serviceId: service.id, ...bookingData })
      setStep(3)
    } catch (error) {
      console.error("Booking failed:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-card rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="font-semibold text-foreground">
            {step === 1 ? "Schedule Service" : step === 2 ? "Confirm Booking" : "Booking Confirmed"}
          </h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground text-2xl">
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Preferred Date</label>
                <input
                  type="date"
                  value={bookingData.date}
                  onChange={handleDateChange}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Preferred Time</label>
                <input
                  type="time"
                  value={bookingData.time}
                  onChange={handleTimeChange}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Additional Notes (Optional)</label>
                <textarea
                  value={bookingData.notes}
                  onChange={(e) => setBookingData((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder="Any special requests or details..."
                  rows={3}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="bg-secondary/50 rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-foreground">{service.name}</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Provider:</span>
                    <span className="text-foreground">{service.providerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="text-foreground">{bookingData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="text-foreground">{bookingData.time}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between font-semibold text-foreground">
                  <span>Total Price:</span>
                  <span>₦{service.basePrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-accent/20 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-accent rounded-full" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Booking Confirmed!</h3>
                <p className="text-sm text-muted-foreground">You'll receive a confirmation in your email shortly</p>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4 border-t border-border">
            {step < 3 && (
              <>
                <Button
                  variant="outline"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="flex-1 border-border hover:bg-secondary bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => (step === 1 ? setStep(2) : handleBooking())}
                  disabled={isSubmitting || (step === 1 && (!bookingData.date || !bookingData.time))}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {step === 1 ? "Continue" : "Confirm Booking"}
                </Button>
              </>
            )}
            {step === 3 && (
              <Button onClick={onClose} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Done
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
