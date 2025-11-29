export interface Service {
  id: string
  name: string
  description: string
  categoryId: number
  basePrice: number
  rating: number
  reviewCount: number
  providerId: string
  providerName: string
  providerImage?: string
  image?: string
  duration: string
  responseTime: string
}

export interface Provider {
  id: string
  name: string
  email: string
  phone: string
  bio: string
  image?: string
  rating: number
  reviewCount: number
  yearsExperience: number
  certifications?: string[]
  services: string[]
}

export interface BookingSession {
  serviceId: string
  providerId: string
  date?: Date
  time?: string
  price: number
  notes?: string
}
