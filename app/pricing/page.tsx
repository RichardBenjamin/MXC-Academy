import type { Metadata } from "next"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield } from "lucide-react"
import { courses } from "@/lib/courses"
import { PricingPlans } from "./pricing-plans"

export const metadata: Metadata = {
  title: "Pricing & Enrollment",
  description:
    "View MXC Academy pricing plans. Choose individual courses or bundle packages with career support, certificates, and lifetime access.",
}

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">
              Pricing
            </Badge>
            <h1 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Invest in Your Future
            </h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Transparent pricing with no hidden fees. Choose the plan that fits your learning goals and budget.
            </p>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-6">
          <PricingPlans />

          {/* Trust */}
          <div className="mt-16 rounded-xl border border-border bg-card p-8">
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
              <Shield className="h-10 w-10 text-primary" />
              <h3 className="font-display text-xl font-bold text-foreground">
                Satisfaction Guaranteed
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                We stand behind the quality of our courses. If you are not satisfied within the first 14 days, we offer a full refund, no questions asked. Your investment is protected while you explore and learn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Individual Course Pricing */}
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
              Individual Course Pricing
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Prefer to start with a single course? Here is a breakdown of each course and its pricing.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-xl border border-border">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Course</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Level</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Duration</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Price</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course) => (
                    <tr key={course.slug} className="border-b border-border last:border-0">
                      <td className="px-6 py-4">
                        <Link href={`/courses/${course.slug}`} className="text-sm font-medium text-foreground hover:text-primary">
                          {course.title}
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className="text-xs">{course.level}</Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{course.duration}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-foreground">₦{course.price.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/courses/${course.slug}`}>View Details</Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
