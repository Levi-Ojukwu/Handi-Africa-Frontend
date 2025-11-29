"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Wrench, Home, Zap, Droplet, Paintbrush as PaintBrush, Smartphone, Leaf, Briefcase } from "lucide-react"

const categories = [
  { id: 1, name: "Repairs", icon: Wrench, color: "from-blue-500 to-blue-600" },
  { id: 2, name: "Cleaning", icon: Home, color: "from-green-500 to-green-600" },
  { id: 3, name: "Electrical", icon: Zap, color: "from-yellow-500 to-yellow-600" },
  { id: 4, name: "Plumbing", icon: Droplet, color: "from-cyan-500 to-cyan-600" },
  { id: 5, name: "Painting", icon: PaintBrush, color: "from-purple-500 to-purple-600" },
  { id: 6, name: "Tech Support", icon: Smartphone, color: "from-indigo-500 to-indigo-600" },
  { id: 7, name: "Landscaping", icon: Leaf, color: "from-lime-500 to-lime-600" },
  { id: 8, name: "Consulting", icon: Briefcase, color: "from-orange-500 to-orange-600" },
]

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Popular Services</h2>
          <p className="text-lg text-muted-foreground">Browse trusted professionals across all categories</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Link key={category.id} href={`/services?category=${category.id}`}>
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden border-0">
                  <div
                    className={`bg-gradient-to-br ${category.color} p-8 flex flex-col items-center justify-center space-y-4 h-32 text-white group-hover:shadow-lg transition-transform group-hover:scale-105`}
                  >
                    <IconComponent className="w-8 h-8" />
                    <span className="font-semibold text-center text-sm">{category.name}</span>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
