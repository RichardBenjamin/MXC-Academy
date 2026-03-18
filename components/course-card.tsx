import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import {
  Clock,
  ArrowRight,
  Brain,
  Shield,
  Monitor,
  Server,
  Palette,
  GitBranch,
  Layers,
  TrendingUp,
} from "lucide-react"
import type { Course } from "@/lib/courses"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain,
  Shield,
  Monitor,
  Server,
  Palette,
  GitBranch,
  Layers,
  TrendingUp,
}

export function CourseCard({ course }: { course: Course }) {
  const Icon = iconMap[course.icon] || Brain

  return (
    <Card className="group flex flex-col transition-all hover:shadow-lg">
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
          <Badge variant="outline" className="text-xs">
            {course.level}
          </Badge>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            {course.duration}
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{course.mode}</p>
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
}
