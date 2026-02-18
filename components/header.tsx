import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <span className="hidden sm:inline font-bold text-lg text-foreground">Handi-Africa</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/services" className="text-foreground hover:text-accent transition-colors font-medium">
              Services
            </Link>
            <Link href="https://docs.google.com/forms/d/e/1FAIpQLSdpRWcNTkDKrjRpeHOrpSk5jS6sGmHP0klFq4Aa4iHZvjv9vg/viewform?usp=publish-editor" className="text-foreground hover:text-accent transition-colors font-medium">
              Become a Provider
            </Link>
          </nav>

          {/* <div className="flex items-center gap-3">
            <Button variant="ghost" asChild className="text-foreground border border-primary bg-green-50 hover:bg-primary">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div> */}

          <button className="md:hidden p-2">
            <Menu className="w-6 h-6 text-foreground" />
          </button>
        </div>
      </div>
    </header>
  )
}
