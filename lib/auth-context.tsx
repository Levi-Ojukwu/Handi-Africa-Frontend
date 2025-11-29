"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: "customer" | "provider" | "admin"
  profileComplete: boolean
  createdAt: Date
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string, phone: string) => Promise<void>
  logout: () => void
  error: string | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)
    try {
      // TODO: Replace with actual API call
      if (!email || !password) {
        throw new Error("Email and password are required")
      }

      const mockUser: User = {
        id: "1",
        name: "John Doe",
        email,
        phone: "+234 (0) 123 456 7890",
        role: "customer",
        profileComplete: true,
        createdAt: new Date(),
      }

      setUser(mockUser)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed"
      setError(message)
      throw new Error(message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const signup = useCallback(async (email: string, password: string, name: string, phone: string) => {
    setIsLoading(true)
    setError(null)
    try {
      if (!email || !password || !name || !phone) {
        throw new Error("All fields are required")
      }

      if (password.length < 8) {
        throw new Error("Password must be at least 8 characters")
      }

      // TODO: Replace with actual API call
      const mockUser: User = {
        id: Math.random().toString(),
        name,
        email,
        phone,
        role: "customer",
        profileComplete: false,
        createdAt: new Date(),
      }

      setUser(mockUser)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Signup failed"
      setError(message)
      throw new Error(message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setError(null)
  }, [])

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    error,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
