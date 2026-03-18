import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { CoursesGrid } from "@/components/courses-grid"

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Browse all MXC Academy courses. Learn AI, Cybersecurity, Frontend & Backend Development, UI/UX Design, DevOps, Product Design, and Digital Marketing.",
}

export default function CoursesPage() {
  return (
    <>
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">
              Our Courses
            </Badge>
            <h1 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Find Your Perfect Course
            </h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Explore 8 expert-designed courses across tech, design, and marketing. Filter by skill level or category to find the right fit for your career goals.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-6">
          <CoursesGrid />
        </div>
      </section>
    </>
  )
}
