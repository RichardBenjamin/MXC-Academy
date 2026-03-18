"use client"

import { useState } from "react"
import amplitude from "@/amplitude"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    detail: "hello@mxcacademy.com",
    description: "Send us an email and we will respond within 24 hours.",
  },
  {
    icon: Phone,
    title: "Phone",
    detail: "+1 (555) 123-4567",
    description: "Available Monday to Friday, 9 AM - 6 PM EST.",
  },
  {
    icon: MapPin,
    title: "Office",
    detail: "123 Innovation Drive, San Francisco, CA",
    description: "Visit us for in-person consultations (by appointment).",
  },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    amplitude.track('Contact Form Submitted')
    setSubmitted(true)
  }

  return (
    <>
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">
              Contact Us
            </Badge>
            <h1 className="text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Have questions about our courses, enrollment, or career support? We are here to help. Reach out and our team will get back to you promptly.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact Info */}
            <div className="flex flex-col gap-6 lg:col-span-2">
              {contactInfo.map((info) => (
                <Card key={info.title}>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        {info.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-primary">
                        {info.detail}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {info.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="mt-4">
                <h3 className="text-sm font-semibold text-foreground">
                  Follow Us
                </h3>
                <div className="mt-3 flex gap-4">
                  {["Twitter", "LinkedIn", "YouTube", "Instagram"].map(
                    (social) => (
                      <a
                        key={social}
                        href="#"
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {social}
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <Card>
                <CardContent className="p-8">
                  {submitted ? (
                    <div className="flex flex-col items-center py-12 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <Mail className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                        Message Sent!
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Thank you for reaching out. Our team will get back to
                        you within 24 hours.
                      </p>
                      <Button
                        className="mt-6"
                        variant="outline"
                        onClick={() => setSubmitted(false)}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                      <h2 className="font-display text-xl font-bold text-foreground">
                        Send Us a Message
                      </h2>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="firstName"
                            className="mb-2 block text-sm font-medium text-foreground"
                          >
                            First Name
                          </label>
                          <Input
                            id="firstName"
                            placeholder="John"
                            required
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="lastName"
                            className="mb-2 block text-sm font-medium text-foreground"
                          >
                            Last Name
                          </label>
                          <Input
                            id="lastName"
                            placeholder="Doe"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium text-foreground"
                        >
                          Email Address
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="subject"
                          className="mb-2 block text-sm font-medium text-foreground"
                        >
                          Subject
                        </label>
                        <Input
                          id="subject"
                          placeholder="Course inquiry, enrollment, etc."
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="message"
                          className="mb-2 block text-sm font-medium text-foreground"
                        >
                          Message
                        </label>
                        <Textarea
                          id="message"
                          placeholder="Tell us how we can help..."
                          rows={5}
                          required
                        />
                      </div>
                      <Button type="submit" size="lg" className="w-full sm:w-auto">
                        Send Message
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
