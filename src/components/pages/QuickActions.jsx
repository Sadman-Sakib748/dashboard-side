"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FolderOpen, Package, Users } from "lucide-react"

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common tasks and shortcuts</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-3">
          <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
            <FolderOpen className="h-6 w-6" />
            <span>Add Category</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
            <Package className="h-6 w-6" />
            <span>Add Product</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
            <Users className="h-6 w-6" />
            <span>Manage Users</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
