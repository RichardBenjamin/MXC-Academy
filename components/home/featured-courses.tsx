import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Clock, ArrowRight, Brain, Shield, Monitor, Server } from "lucide-react"
import { courses } from "@/lib/courses"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain,
  Shield,
  Monitor,
  Server,
}

const featuredSlugs = [
  "artificial-intelligence",
  "cyber-security",
  "frontend-development",
  "backend-development",
]

export function FeaturedCourses() {
  const featured = courses.filter((c) => featuredSlugs.includes(c.slug))

  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4">Popular Courses</Badge>
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Start Learning Today
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Choose from our most popular courses designed to take you from beginner to job-ready.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((course) => {
            const Icon = iconMap[course.icon] || Brain
            return (
              <Card
                key={course.slug}
                className="group flex flex-col transition-all hover:shadow-lg"
              >
                <CardHeader className="pb-4">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {course.title}
                  </h3>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {course.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Badge variant="outline" className="text-xs">{course.level}</Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {course.duration}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between">
                  <span className="text-lg font-bold text-foreground">₦{course.price.toLocaleString()}</span>
                  <Button variant="ghost" size="sm" className="gap-1 text-primary" asChild>
                    <Link href={`/courses/${course.slug}`}>
                      View Course
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/courses" className="gap-2">
              View All Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
