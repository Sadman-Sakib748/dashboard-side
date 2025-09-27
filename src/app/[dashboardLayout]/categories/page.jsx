"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CategoryForm({ onSubmit }) {
  const [categoryName, setCategoryName] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!categoryName.trim()) return
    const newCategory = {
      categoryName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    onSubmit?.(newCategory) // send data to parent / API
    setCategoryName("")
  }

  return (
    <Card className="max-w-md mx-auto mt-10 shadow-lg rounded-2xl">
      <CardHeader>
        <CardTitle>Create Category</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="categoryName">Category Name</Label>
            <Input
              id="categoryName"
              type="text"
              placeholder="Enter category name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Create Category
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
