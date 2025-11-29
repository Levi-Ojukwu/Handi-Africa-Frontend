"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle2, Loader2, AlertCircle, Plus, X } from "lucide-react"

interface ProviderFormData {
  companyName: string
  yearsExperience: string
  bio: string
  certifications: string[]
  services: string[]
  bankName: string
  accountNumber: string
}

const availableServices = [
  "Plumbing",
  "Electrical",
  "Cleaning",
  "Repairs",
  "Painting",
  "Tech Support",
  "Landscaping",
  "Consulting",
]

export function ProviderForm({ onSuccess }: { onSuccess?: () => void }) {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<ProviderFormData>({
    companyName: "",
    yearsExperience: "",
    bio: "",
    certifications: [],
    services: [],
    bankName: "",
    accountNumber: "",
  })
  const [certInput, setCertInput] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const toggleService = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
  }

  const addCertification = () => {
    if (certInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        certifications: [...prev.certifications, certInput.trim()],
      }))
      setCertInput("")
    }
  }

  const removeCertification = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index),
    }))
  }

  const handleNextStep = () => {
    setError(null)

    if (step === 1) {
      if (!formData.companyName.trim()) {
        setError("Company name is required")
        return
      }
      if (!formData.yearsExperience) {
        setError("Years of experience is required")
        return
      }
      if (!formData.bio.trim()) {
        setError("Bio is required")
        return
      }
    } else if (step === 2) {
      if (formData.services.length === 0) {
        setError("Select at least one service")
        return
      }
    } else if (step === 3) {
      if (!formData.bankName.trim() || !formData.accountNumber.trim()) {
        setError("Bank details are required")
        return
      }
    }

    setStep(step + 1)
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    setError(null)

    try {
      // TODO: Replace with actual API call to register provider
      console.log("Provider registration:", formData)

      if (onSuccess) {
        onSuccess()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        {[1, 2, 3].map((num) => (
          <div key={num} className="flex items-center gap-2">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                step >= num ? "bg-primary text-primary-foreground" : "bg-border text-muted-foreground"
              }`}
            >
              {step > num ? <CheckCircle2 className="w-5 h-5" /> : num}
            </div>
            {num < 3 && <div className={`h-1 w-12 transition-all ${step > num ? "bg-primary" : "bg-border"}`} />}
          </div>
        ))}
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-sm text-foreground">{error}</p>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Business Information</h3>
            <p className="text-sm text-muted-foreground">Tell us about your service business</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Company/Business Name</label>
              <Input
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                placeholder="Your business name"
                className="bg-card border-border"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Years of Experience</label>
              <Input
                name="yearsExperience"
                type="number"
                value={formData.yearsExperience}
                onChange={handleInputChange}
                placeholder="e.g., 5"
                min="0"
                className="bg-card border-border"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Tell customers about your experience and expertise..."
                rows={4}
                className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Services & Certifications</h3>
            <p className="text-sm text-muted-foreground">What services do you offer?</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Select Services</label>
              <div className="grid grid-cols-2 gap-3">
                {availableServices.map((service) => (
                  <button
                    key={service}
                    onClick={() => toggleService(service)}
                    className={`px-4 py-3 rounded-lg border-2 transition-all text-sm font-medium ${
                      formData.services.includes(service)
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    }`}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Professional Certifications</label>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    value={certInput}
                    onChange={(e) => setCertInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addCertification()}
                    placeholder="e.g., HVAC Certified"
                    className="bg-card border-border"
                  />
                  <Button
                    type="button"
                    onClick={addCertification}
                    variant="outline"
                    className="border-border hover:bg-secondary bg-transparent"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {formData.certifications.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.certifications.map((cert, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-secondary px-3 py-2 rounded-lg">
                        <span className="text-sm text-foreground">{cert}</span>
                        <button
                          type="button"
                          onClick={() => removeCertification(idx)}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Payment Information</h3>
            <p className="text-sm text-muted-foreground">Where should we send your earnings?</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Bank Name</label>
              <Input
                name="bankName"
                value={formData.bankName}
                onChange={handleInputChange}
                placeholder="e.g., Access Bank"
                className="bg-card border-border"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Account Number</label>
              <Input
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleInputChange}
                placeholder="Your account number"
                className="bg-card border-border"
              />
            </div>

            <div className="bg-secondary/50 border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">
                Your payment information is encrypted and secure. We only use it to process your earnings.
              </p>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Review Your Information</h3>
            <p className="text-sm text-muted-foreground">Please verify everything looks correct</p>
          </div>

          <div className="space-y-4 bg-secondary/50 rounded-lg p-6">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Company</h4>
              <p className="text-sm text-muted-foreground">{formData.companyName}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Experience</h4>
              <p className="text-sm text-muted-foreground">{formData.yearsExperience} years</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Services</h4>
              <p className="text-sm text-muted-foreground">{formData.services.join(", ")}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Bank</h4>
              <p className="text-sm text-muted-foreground">{formData.bankName}</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        {step > 1 && (
          <Button
            variant="outline"
            onClick={() => setStep(step - 1)}
            disabled={isLoading}
            className="border-border hover:bg-secondary"
          >
            Back
          </Button>
        )}
        <Button
          onClick={step === 4 ? handleSubmit : handleNextStep}
          disabled={isLoading}
          className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
              Processing...
            </>
          ) : step === 4 ? (
            "Complete Registration"
          ) : (
            "Next"
          )}
        </Button>
      </div>
    </div>
  )
}
