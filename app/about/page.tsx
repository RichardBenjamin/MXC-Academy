import type { Metadata } from "next"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Target,
  Eye,
  Lightbulb,
  Users,
  BookOpen,
  Briefcase,
  ArrowRight,
} from "lucide-react"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MXC Academy's mission, vision, and teaching approach. We empower learners with practical digital skills and career-focused education.",
}

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To democratize quality tech education by providing accessible, industry-relevant courses that empower individuals to build successful careers in the digital economy.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To become the leading global platform for digital skills education, where every learner has the tools, mentorship, and community to achieve their career aspirations.",
  },
  {
    icon: Lightbulb,
    title: "Our Approach",
    description:
      "We believe in learning by doing. Every course is built around hands-on projects, real-world scenarios, and mentorship from industry professionals who have been where you want to go.",
  },
]

const pillars = [
  {
    icon: BookOpen,
    title: "Practical Learning",
    description:
      "No dry theory lectures. Every lesson is designed around real-world applications. Build projects that mirror what you will do on the job, guided by structured curriculum and expert feedback.",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description:
      "Our mentors are working professionals from leading tech companies. They bring current industry insights, code reviews, and career guidance that textbooks simply cannot provide.",
  },
  {
    icon: Briefcase,
    title: "Career Growth",
    description:
      "Learning is just the beginning. We provide resume reviews, interview preparation, portfolio guidance, and connections to our hiring partner network to accelerate your job search.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              About MXC Academy
            </Badge>
            <h1 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Building the Future of Digital Education
            </h1>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              MXC Academy was founded with a simple belief: quality tech education should be accessible to everyone. We combine industry expertise with modern pedagogy to create learning experiences that truly prepare you for the real world.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Approach */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {values.map((val) => (
              <div
                key={val.title}
                className="rounded-xl border border-border bg-card p-8"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <val.icon className="h-6 w-6 text-primary" />
                </div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  {val.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Pillars */}
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
              Our Teaching Philosophy
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Three core pillars guide everything we do at MXC Academy.
            </p>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-3">
            {pillars.map((pillar, index) => (
              <div key={pillar.title} className="relative">
                <span className="font-display text-6xl font-bold text-primary/10">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <pillar.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-primary-foreground">
            Join the MXC Academy Community
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Start your journey today and become part of a global community of learners, mentors, and industry professionals.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="w-full gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90 sm:w-auto"
              asChild
            >
              <Link href="/courses">
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
              asChild
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
