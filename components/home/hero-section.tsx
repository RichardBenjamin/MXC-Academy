import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Award, BookOpen, Users } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-card">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.08),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--accent)/0.06),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm font-medium">
            Now enrolling for 2026 cohorts
          </Badge>

          <h1 className="text-balance font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Launch Your Career in{" "}
            <span className="text-primary">Tech & Digital Skills</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Master in-demand skills with industry-expert mentors, hands-on projects, and
            career support. From AI to Digital Marketing, we prepare you for the jobs
            of tomorrow.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="w-full px-8 sm:w-auto" asChild>
              <Link href="/pricing">Enroll Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full px-8 sm:w-auto" asChild>
              <Link href="/courses">Explore Courses</Link>
            </Button>
          </div>

          <div className="mt-16 flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Award className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">Certified</p>
                <p className="text-xs text-muted-foreground">Industry certificates</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">Expert Mentors</p>
                <p className="text-xs text-muted-foreground">Industry professionals</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">Real-World Skills</p>
                <p className="text-xs text-muted-foreground">Project-based learning</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
