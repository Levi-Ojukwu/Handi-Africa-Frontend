import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function CtaSection() {
  return (
    <section className="py-16 md:py-24 bg-linear-to-b from-gray-50 via-gray-400 to-primary text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <Image
              src="/images/become-provider.jpg"
              alt="Professional service provider"
              width={500}
              height={500}
              className="rounded-xl shadow-2xl object-cover w-full h-[400px] md:h-[500px]"
            />
          </div>

          <div className="order-1 md:order-2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Ready to Get Started?</h2>
              <p className="text-lg text-white/90 max-w-2xl">
                Join thousands of customers finding trusted service providers in their community
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <Link href="/services">Find Services</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary bg-transparent font-semibold"
              >
                <Link href="/become-provider">Become a Provider</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
