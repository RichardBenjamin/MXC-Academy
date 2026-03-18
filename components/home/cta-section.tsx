"use client"

import Link from "next/link"
import amplitude from "@/amplitude"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section className="bg-primary py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Ready to Transform Your Career?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80">
            Join thousands of students who have already started their journey with MXC Academy. Enroll today and take the first step toward your dream career.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="w-full gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90 sm:w-auto"
              asChild
              onClick={() => amplitude.track('Get Started Clicked', { source: 'hero_cta' })}
            >
              <Link href="/pricing">
                Get Started Today
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 sm:w-auto"
              asChild
              onClick={() => amplitude.track('Browse Courses Clicked', { source: 'hero_cta' })}
            >
              <Link href="/courses">Browse Courses</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

