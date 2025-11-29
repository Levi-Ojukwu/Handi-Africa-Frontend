"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Service } from "@/lib/types"
import { Star, Clock, MessageCircle } from "lucide-react"

interface ServiceCardProps {
  service: Service
  onBook?: (serviceId: string) => void
}

export function ServiceCard({ service, onBook }: ServiceCardProps) {
  return (
    <Card className="group overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
      <div className="relative h-48 bg-muted overflow-hidden">
        <img
          src={service.image || "/placeholder.svg"}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
          ₦{service.basePrice.toLocaleString()}
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {service.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{service.description}</p>
        </div>

        <div className="flex items-center gap-2 text-sm text-foreground">
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold text-accent">
            {service.providerName.charAt(0)}
          </div>
          <span className="font-medium">{service.providerName}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="font-semibold text-foreground">{service.rating}</span>
            <span className="text-muted-foreground">({service.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{service.duration}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-primary">
          <MessageCircle className="w-4 h-4" />
          <span>Response in {service.responseTime}</span>
        </div>

        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
          <Link href={`/services/${service.id}`}>View Details</Link>
        </Button>
      </div>
    </Card>
  )
}
