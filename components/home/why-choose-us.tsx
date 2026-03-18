import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Award,
  Users,
  Briefcase,
  Code,
  HeartHandshake,
} from "lucide-react"

const benefits = [
  {
    icon: BookOpen,
    title: "Industry-Relevant Curriculum",
    description:
      "Our courses are designed in collaboration with industry leaders to ensure you learn what employers actually need.",
  },
  {
    icon: Code,
    title: "Hands-On Projects",
    description:
      "Build real-world projects from day one. Every course includes practical assignments that strengthen your portfolio.",
  },
  {
    icon: Award,
    title: "Certificates of Completion",
    description:
      "Earn recognized certificates that validate your skills and boost your professional credibility.",
  },
  {
    icon: Users,
    title: "Expert Mentors",
    description:
      "Learn from experienced professionals who bring years of industry expertise to every lesson.",
  },
  {
    icon: Briefcase,
    title: "Career Support & Guidance",
    description:
      "Get resume reviews, interview prep, and career coaching to help you land your dream role.",
  },
  {
    icon: HeartHandshake,
    title: "Supportive Community",
    description:
      "Join a global community of learners. Collaborate, network, and grow with peers who share your ambitions.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-card py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4">Why MXC Academy</Badge>
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything You Need to Succeed
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            We combine expert instruction, practical projects, and career support to give you the best learning experience.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group flex gap-4 rounded-xl border border-border bg-background p-6 transition-all hover:border-primary/20 hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/15">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
