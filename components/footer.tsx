import Link from "next/link"
import { GraduationCap } from "lucide-react"

const footerLinks = {
  Platform: [
    { href: "/courses", label: "All Courses" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ],
  Courses: [
    { href: "/courses/artificial-intelligence", label: "Artificial Intelligence" },
    { href: "/courses/cyber-security", label: "Cyber Security" },
    { href: "/courses/frontend-development", label: "Frontend Development" },
    { href: "/courses/backend-development", label: "Backend Development" },
  ],
  Resources: [
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Support" },
    { href: "/about", label: "Careers" },
    { href: "/about", label: "Blog" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                MXC Academy
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Empowering learners worldwide with industry-relevant digital skills, expert mentorship, and career-focused education.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-4 text-sm font-semibold text-foreground">{category}</h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            2026 MXC Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
