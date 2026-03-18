"use client"

import type { Metadata } from "next"
import Link from "next/link"
import amplitude from "@/amplitude"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { CheckCircle2, ArrowRight, Shield } from "lucide-react"
import { courses } from "@/lib/courses"

export const metadata: Metadata = {
  title: "Pricing & Enrollment",
  description:
    "View MXC Academy pricing plans. Choose individual courses or bundle packages with career support, certificates, and lifetime access.",
}

const plans = [
  {
    name: "Single Course",
    description: "Perfect for focused learning on one topic.",
    price: "From ₦350,000",
    priceNote: "per course",
    features: [
      "Full course access",
      "Hands-on projects",
      "Certificate of completion",
      "Community access",
      "Lifetime course updates",
    ],
    cta: "Choose a Course",
    href: "/courses",
    highlighted: false,
  },
  {
    name: "Pro Bundle",
    description: "Best value for career changers. Choose any 3 courses.",
    price: "₦999,000",
    priceNote: "one-time payment",
    features: [
      "Any 3 courses",
      "All single course benefits",
      "1-on-1 mentor sessions",
      "Resume & portfolio review",
      "Priority support",
      "Career coaching",
    ],
    cta: "Get Pro Bundle",
    href: "/contact",
    highlighted: true,
  },
  {
    name: "Full Access",
    description: "Unlimited access to every course. For ambitious learners.",
    price: "₦1,800,000",
    priceNote: "one-time payment",
    features: [
      "All 8 courses",
      "All Pro Bundle benefits",
      "Exclusive workshops",
      "Hiring partner network",
      "Interview preparation",
      "Dedicated career advisor",
    ],
    cta: "Get Full Access",
    href: "/contact",
    highlighted: false,
  },
]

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
          <div className="grid gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`flex flex-col ${
                  plan.highlighted
                    ? "border-2 border-primary shadow-lg"
                    : ""
                }`}
              >
                <CardHeader className="pb-4">
                  {plan.highlighted && (
                    <Badge className="mb-3 w-fit">Most Popular</Badge>
                  )}
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="mb-6">
                    <span className="font-display text-4xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="ml-2 text-sm text-muted-foreground">
                      {plan.priceNote}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full gap-2"
                    variant={plan.highlighted ? "default" : "outline"}
                    size="lg"
                    asChild
                    onClick={() => amplitude.track('Pricing CTA Clicked', { plan: plan.name })}
                  >
                    <Link href={plan.href}>
                      {plan.cta}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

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
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Course
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Level
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Duration
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Price
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course) => (
                    <tr
                      key={course.slug}
                      className="border-b border-border last:border-0"
                    >
                      <td className="px-6 py-4">
                        <Link
                          href={`/courses/${course.slug}`}
                          className="text-sm font-medium text-foreground hover:text-primary"
                        >
                          {course.title}
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className="text-xs">
                          {course.level}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {course.duration}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-foreground">
                        ₦{course.price.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/courses/${course.slug}`}>
                            View Details
                          </Link>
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
