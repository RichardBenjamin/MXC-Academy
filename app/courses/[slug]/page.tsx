import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { courses, getCourseBySlug } from "@/lib/courses"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  CheckCircle2,
  Clock,
  Award,
  BookOpen,
  Briefcase,
  ArrowRight,
  ChevronRight,
} from "lucide-react"

export async function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const course = getCourseBySlug(slug)
  if (!course) return { title: "Course Not Found" }
  return {
    title: course.title,
    description: course.shortDescription,
  }
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const course = getCourseBySlug(slug)
  if (!course) notFound()

  return (
    <>
      {/* Hero */}
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/courses" className="hover:text-foreground">
              Courses
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{course.title}</span>
          </div>

          <div className="mt-8 grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="secondary">{course.level}</Badge>
                <Badge variant="outline">{course.category}</Badge>
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {course.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                {course.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="h-4 w-4 text-primary" />
                  {course.mode}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Award className="h-4 w-4 text-primary" />
                  Certificate included
                </div>
              </div>
            </div>

            <div>
              <Card className="sticky top-24 border-2 border-primary/20">
                <CardContent className="p-6">
                  <p className="font-display text-4xl font-bold text-foreground">
                    ₦{course.price.toLocaleString()}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    One-time payment. Lifetime access.
                  </p>
                  <Button className="mt-6 w-full gap-2" size="lg" asChild>
                    <Link href="/pricing">
                      Enroll Now
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="mt-3 w-full"
                    size="lg"
                    asChild
                  >
                    <Link href="/contact">Ask a Question</Link>
                  </Button>
                  <ul className="mt-6 flex flex-col gap-3">
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {course.duration} of content
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      Hands-on projects
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {course.certification}
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      Career support
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-bold text-foreground">
                What You Will Learn
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {course.outcomes.map((outcome) => (
                  <div key={outcome} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {outcome}
                    </p>
                  </div>
                ))}
              </div>

              {/* Syllabus */}
              <h2 className="mt-16 font-display text-2xl font-bold text-foreground">
                Course Syllabus
              </h2>
              <Accordion type="single" collapsible className="mt-8">
                {course.syllabus.map((module, index) => (
                  <AccordionItem
                    key={module.title}
                    value={`module-${index}`}
                  >
                    <AccordionTrigger className="text-left">
                      <span className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-sm font-semibold text-primary">
                          {index + 1}
                        </span>
                        <span className="font-medium">{module.title}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="ml-11 flex flex-col gap-2">
                        {module.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <div className="h-1.5 w-1.5 rounded-full bg-primary/50" />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              {/* Tools */}
              <h2 className="mt-16 font-display text-2xl font-bold text-foreground">
                Tools & Technologies
              </h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {course.tools.map((tool) => (
                  <Badge key={tool} variant="secondary" className="px-3 py-1.5">
                    {tool}
                  </Badge>
                ))}
              </div>

              {/* Career Benefits */}
              <h2 className="mt-16 font-display text-2xl font-bold text-foreground">
                Career Benefits
              </h2>
              <div className="mt-8 flex flex-col gap-4">
                {course.careerBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>

              {/* FAQ */}
              <h2 className="mt-16 font-display text-2xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
              <Accordion type="single" collapsible className="mt-8">
                {course.faq.map((item, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger className="text-left font-medium">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Sidebar area for spacing on desktop */}
            <div className="hidden lg:block" />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-primary-foreground">
            Ready to Start Learning?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Enroll in {course.title} today and take the next step in your career.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="w-full gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90 sm:w-auto"
              asChild
            >
              <Link href="/pricing">
                Enroll for ₦{course.price.toLocaleString()}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
              asChild
            >
              <Link href="/courses">View All Courses</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
