import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "AI Engineer at TechCorp",
    course: "Artificial Intelligence",
    feedback:
      "MXC Academy transformed my career. The AI course was comprehensive, practical, and the mentors genuinely cared about my progress. I landed my dream job within 3 months of completing the course.",
    rating: 5,
  },
  {
    name: "James Okonkwo",
    role: "Frontend Developer at StartupX",
    course: "Frontend Development",
    feedback:
      "The hands-on approach at MXC Academy is what sets it apart. I built real projects, got code reviews from experts, and walked away with a portfolio that impressed employers.",
    rating: 5,
  },
  {
    name: "Maria Rodriguez",
    role: "Cybersecurity Analyst at SecureTech",
    course: "Cyber Security",
    feedback:
      "The cybersecurity labs were incredible. Working with real tools in simulated environments gave me the confidence to handle real-world security challenges from day one.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Product Designer at DesignCo",
    course: "UI/UX Design",
    feedback:
      "Coming from a non-design background, I was nervous. But the structured curriculum and patient mentors helped me build a strong foundation. Now I design products used by millions.",
    rating: 5,
  },
  {
    name: "Amira Hassan",
    role: "Digital Marketing Lead at GrowthLab",
    course: "Digital Marketing",
    feedback:
      "The digital marketing course at MXC Academy gave me practical skills I could use immediately. The real campaign experience was invaluable for landing my current role.",
    rating: 5,
  },
  {
    name: "Alex Thompson",
    role: "DevOps Engineer at CloudScale",
    course: "DevOps Engineering",
    feedback:
      "The DevOps course covered everything from Docker to Kubernetes to CI/CD. The instructor-led sessions made complex topics approachable. Highly recommend for anyone entering DevOps.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4">Student Stories</Badge>
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Hear From Our Graduates
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Thousands of students have transformed their careers with MXC Academy. Here are some of their stories.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="flex flex-col">
              <CardContent className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {`"${t.feedback}"`}
                </p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {t.course}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
