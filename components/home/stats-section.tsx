const stats = [
  { value: "10,000+", label: "Students Enrolled" },
  { value: "8", label: "Expert-Led Courses" },
  { value: "95%", label: "Completion Rate" },
  { value: "87%", label: "Career Placement" },
]

export function StatsSection() {
  return (
    <section className="border-y border-border bg-muted/50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl font-bold text-primary sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
