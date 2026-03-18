"use client"

import Link from "next/link"
import amplitude from "@/amplitude"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { CheckCircle2, ArrowRight } from "lucide-react"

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

export function PricingPlans() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {plans.map((plan) => (
        <Card
          key={plan.name}
          className={`flex flex-col ${
            plan.highlighted ? "border-2 border-primary shadow-lg" : ""
          }`}
        >
          <CardHeader className="pb-4">
            {plan.highlighted && (
              <Badge className="mb-3 w-fit">Most Popular</Badge>
            )}
            <h3 className="font-display text-xl font-bold text-foreground">
              {plan.name}
            </h3>
            <p className="text-sm text-muted-foreground">{plan.description}</p>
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
              onClick={() =>
                amplitude.track("Pricing CTA Clicked", { plan: plan.name })
              }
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
  )
}
