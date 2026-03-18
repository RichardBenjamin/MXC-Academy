import type { Metadata } from "next"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Find answers to frequently asked questions about MXC Academy courses, enrollment, certificates, and more.",
}

const faqCategories = [
  {
    title: "Courses & Curriculum",
    questions: [
      {
        q: "How long are the courses?",
        a: "Course durations range from 10 to 16 weeks depending on the complexity and depth of the subject matter. Each course includes a detailed syllabus with weekly milestones.",
      },
      {
        q: "Are courses self-paced or instructor-led?",
        a: "We offer both! Some courses are fully self-paced, allowing you to learn on your own schedule, while others are instructor-led with live sessions and recordings available for review.",
      },
      {
        q: "What skill level do I need to start?",
        a: "We have courses for every level. Beginner courses assume no prior knowledge, while Intermediate and Advanced courses may require some foundational skills. Each course page lists specific prerequisites.",
      },
      {
        q: "Can I preview a course before enrolling?",
        a: "Each course page includes a detailed syllabus, learning outcomes, and tools covered. You can also contact us for a consultation to determine which course is right for you.",
      },
    ],
  },
  {
    title: "Certification",
    questions: [
      {
        q: "Do I get a certificate upon completion?",
        a: "Yes! Every completed course earns you an MXC Academy certificate that you can add to your LinkedIn profile, resume, and portfolio to showcase your skills.",
      },
      {
        q: "Are the certificates recognized by employers?",
        a: "Our certificates validate the practical skills you have gained. Many of our hiring partners recognize and value MXC Academy certifications during their recruitment process.",
      },
      {
        q: "What do I need to do to earn a certificate?",
        a: "You need to complete all course modules, submit required projects, and pass the final assessment. The specific requirements are outlined at the start of each course.",
      },
    ],
  },
  {
    title: "Enrollment & Payments",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit cards, debit cards, and PayPal. For bundle purchases, we also offer installment plans to make learning more accessible.",
      },
      {
        q: "Is there a refund policy?",
        a: "Yes, we offer a 14-day satisfaction guarantee. If you are not happy with your course, you can request a full refund within the first 14 days of enrollment, no questions asked.",
      },
      {
        q: "Can I switch courses after enrolling?",
        a: "You can switch to a different course within the first 7 days of enrollment. Contact our support team and they will assist you with the transition.",
      },
    ],
  },
  {
    title: "Learning Support",
    questions: [
      {
        q: "What kind of support do I get during the course?",
        a: "You get access to community forums, direct mentor Q&A sessions, and our support team via email. Pro Bundle and Full Access students also receive 1-on-1 mentor sessions.",
      },
      {
        q: "Do I have lifetime access to course materials?",
        a: "Yes! Once enrolled, you have lifetime access to the course materials, including any future updates and additions to the curriculum.",
      },
      {
        q: "Is there a student community?",
        a: "Absolutely. All students join our private community where you can collaborate with peers, share projects, network, and participate in study groups.",
      },
    ],
  },
]

export default function FaqPage() {
  return (
    <>
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">
              FAQ
            </Badge>
            <h1 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Everything you need to know about MXC Academy, our courses, and the enrollment process.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-3xl px-6">
          {faqCategories.map((category) => (
            <div key={category.title} className="mb-12 last:mb-0">
              <h2 className="mb-6 font-display text-xl font-bold text-foreground">
                {category.title}
              </h2>
              <Accordion type="single" collapsible>
                {category.questions.map((faq, index) => (
                  <AccordionItem key={index} value={`${category.title}-${index}`}>
                    <AccordionTrigger className="text-left font-medium">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="leading-relaxed text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Still Have Questions?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Our team is happy to help. Reach out and we will get back to you within 24 hours.
          </p>
          <Button className="mt-6 gap-2" size="lg" asChild>
            <Link href="/contact">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
