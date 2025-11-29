import { Card } from "@/components/ui/card"
import { CheckCircle2, Clock, Shield, Star } from "lucide-react"

const features = [
  {
    icon: CheckCircle2,
    title: "Verified Providers",
    description: "All service providers are thoroughly vetted and background checked",
  },
  {
    icon: Clock,
    title: "Same-Day Booking",
    description: "Book services instantly and get matched with available providers",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "Safe transactions with escrow protection and verified payment methods",
  },
  {
    icon: Star,
    title: "Rated & Reviewed",
    description: "Make informed decisions based on real customer reviews and ratings",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Why Choose Handi-Africa</h2>
          <p className="text-lg text-muted-foreground">Quality service with complete peace of mind</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <Card key={idx} className="p-6 border border-border hover:border-primary/50 transition-colors">
                <div className="space-y-4">
                  <Icon className="w-10 h-10 text-primary" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
