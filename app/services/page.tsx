"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServiceCard } from "@/components/service-card"
import { ServicesFilter, type FilterState } from "@/components/services-filter"
import { mockServices } from "@/lib/mock-data"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 50000],
    rating: 0,
    sortBy: "rating",
  })

  const filteredServices = useMemo(() => {
    let results = [...mockServices]

    if (searchQuery.trim()) {
      results = results.filter(
        (service) =>
          service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          service.providerName.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    results = results.filter(
      (service) => service.basePrice >= filters.priceRange[0] && service.basePrice <= filters.priceRange[1],
    )

    if (filters.rating > 0) {
      results = results.filter((service) => service.rating >= filters.rating)
    }

    results.sort((a, b) => {
      if (filters.sortBy === "rating") {
        return b.rating - a.rating
      } else if (filters.sortBy === "price-low") {
        return a.basePrice - b.basePrice
      } else if (filters.sortBy === "price-high") {
        return b.basePrice - a.basePrice
      }
      return 0
    })

    return results
  }, [searchQuery, filters])

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 mb-12">
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Browse Services</h1>
              <p className="text-lg text-muted-foreground">Find the perfect service provider for your needs</p>
            </div>

            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search services, providers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 border-border bg-card text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <aside className="md:col-span-1">
              <ServicesFilter onFilterChange={setFilters} />
            </aside>

            <section className="md:col-span-3">
              {filteredServices.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredServices.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">No services found</h3>
                  <p className="text-muted-foreground max-w-sm">
                    Try adjusting your search or filters to find what you're looking for
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
