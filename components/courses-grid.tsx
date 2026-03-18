"use client"

import { useState } from "react"
import { courses } from "@/lib/courses"
import { CourseCard } from "@/components/course-card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"]
const categories = [
  "All Categories",
  "Data & AI",
  "Security",
  "Development",
  "Design",
  "Operations",
  "Marketing",
]

export function CoursesGrid() {
  const [levelFilter, setLevelFilter] = useState("All Levels")
  const [categoryFilter, setCategoryFilter] = useState("All Categories")

  const filtered = courses.filter((c) => {
    const matchLevel = levelFilter === "All Levels" || c.level === levelFilter
    const matchCategory =
      categoryFilter === "All Categories" || c.category === categoryFilter
    return matchLevel && matchCategory
  })

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row">
        <Select value={levelFilter} onValueChange={setLevelFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Skill Level" />
          </SelectTrigger>
          <SelectContent>
            {levels.map((level) => (
              <SelectItem key={level} value={level}>
                {level}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-lg font-medium text-muted-foreground">
            No courses match your filters. Try adjusting your selection.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      )}
    </div>
  )
}
