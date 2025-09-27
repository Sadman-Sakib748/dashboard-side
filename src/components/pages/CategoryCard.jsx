"use client"

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "lucide-react"
import { format } from "date-fns"

export default function CategoryCard({ category }) {
  return (
    <Card className="hover:shadow-md transition-all duration-200">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{category.categoryName}</span>
          <Badge variant="secondary">ID: {category.id.slice(-6)}</Badge>
        </CardTitle>
        <CardDescription>Category information</CardDescription>
      </CardHeader>

      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>
            Created: {format(new Date(category.createdAt), "dd MMM yyyy, HH:mm")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>
            Updated: {format(new Date(category.updatedAt), "dd MMM yyyy, HH:mm")}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
