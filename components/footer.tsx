import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-linear-to-t from-gray-300 to-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <span className="text-white font-bold">H</span>
              </div>
              <span className="font-bold text-lg">Handi-Africa</span>
            </div>
            <p className="text-sm text-white/80">Connecting communities with trusted service providers</p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <div className="space-y-2 text-sm text-white/80">
              <Link href="/services" className="hover:text-accent transition-colors">
                Services
              </Link>
              <Link href="/providers" className="block hover:text-accent transition-colors">
                Providers
              </Link>
              <Link href="/about" className="block hover:text-accent transition-colors">
                About Us
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Support</h4>
            <div className="space-y-2 text-sm text-white/80">
              <Link href="/help" className="hover:text-accent transition-colors">
                Help Center
              </Link>
              <Link href="/safety" className="block hover:text-accent transition-colors">
                Safety
              </Link>
              <Link href="/privacy" className="block hover:text-accent transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@handi-africa.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+234 XXX XXX XXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Lagos, Nigeria</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-sm text-gray-100">
          <p>&copy; 2025 Handi-Africa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
