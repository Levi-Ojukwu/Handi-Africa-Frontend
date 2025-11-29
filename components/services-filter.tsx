"use client"

import { useState, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { ChevronDown } from "lucide-react"

interface FiltersProps {
  onFilterChange: (filters: FilterState) => void
}

export interface FilterState {
  priceRange: [number, number]
  rating: number
  sortBy: "rating" | "price-low" | "price-high"
}

const DEFAULT_FILTERS: FilterState = {
  priceRange: [0, 50000],
  rating: 0,
  sortBy: "rating",
}

export function ServicesFilter({ onFilterChange }: FiltersProps) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)
  const [isOpen, setIsOpen] = useState(false)

  const handlePriceChange = useCallback(
    (value: number[]) => {
      const newFilters = { ...filters, priceRange: [value[0], value[1]] as [number, number] }
      setFilters(newFilters)
      onFilterChange(newFilters)
    },
    [filters, onFilterChange],
  )

  const handleRatingChange = useCallback(
    (value: number) => {
      const newFilters = { ...filters, rating: value }
      setFilters(newFilters)
      onFilterChange(newFilters)
    },
    [filters, onFilterChange],
  )

  const handleSortChange = useCallback(
    (value: "rating" | "price-low" | "price-high") => {
      const newFilters = { ...filters, sortBy: value }
      setFilters(newFilters)
      onFilterChange(newFilters)
    },
    [filters, onFilterChange],
  )

  return (
    <Card className="p-6 border border-border">
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Sort By</h3>
            <button onClick={() => setIsOpen(!isOpen)} className="p-1">
              <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
          </div>
          {isOpen && (
            <div className="space-y-2">
              {["rating", "price-low", "price-high"].map((option) => (
                <button
                  key={option}
                  onClick={() => handleSortChange(option as any)}
                  className={`block w-full text-left px-3 py-2 rounded-md transition-colors ${
                    filters.sortBy === option
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground"
                  }`}
                >
                  {option === "rating" && "Rating (High to Low)"}
                  {option === "price-low" && "Price (Low to High)"}
                  {option === "price-high" && "Price (High to Low)"}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Price Range</h3>
          <div className="space-y-4">
            <Slider
              value={[filters.priceRange[0], filters.priceRange[1]]}
              onValueChange={handlePriceChange}
              min={0}
              max={100000}
              step={1000}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-foreground">
              <span>₦{filters.priceRange[0].toLocaleString()}</span>
              <span>₦{filters.priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Minimum Rating</h3>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1, 0].map((rating) => (
              <button
                key={rating}
                onClick={() => handleRatingChange(rating)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md w-full transition-colors ${
                  filters.rating === rating
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary text-foreground"
                }`}
              >
                {rating > 0 ? `${rating}+ Stars` : "All Ratings"}
              </button>
            ))}
          </div>
        </div>

        <Button
          variant="outline"
          onClick={() => {
            setFilters(DEFAULT_FILTERS)
            onFilterChange(DEFAULT_FILTERS)
          }}
          className="w-full border-border hover:bg-secondary"
        >
          Reset Filters
        </Button>
      </div>
    </Card>
  )
}
