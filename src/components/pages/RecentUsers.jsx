"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal } from "lucide-react"

const recentUsers = [
  { id: 1, name: "Alex Johnson", email: "alex@example.com", role: "Customer", joined: "2 days ago" },
  { id: 2, name: "Sarah Wilson", email: "sarah@example.com", role: "Admin", joined: "1 week ago" },
  { id: 3, name: "Mike Chen", email: "mike@example.com", role: "Customer", joined: "3 days ago" },
  { id: 4, name: "Emma Davis", email: "emma@example.com", role: "Customer", joined: "5 days ago" },
]

export function RecentUsers() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Users</CardTitle>
          <CardDescription>New users who joined recently</CardDescription>
        </div>
        <Button variant="ghost" size="sm">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <div className="text-right">
                <Badge variant={user.role === "Admin" ? "default" : "secondary"}>{user.role}</Badge>
                <p className="text-xs text-muted-foreground mt-1">{user.joined}</p>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4 bg-transparent">
          View All Users
        </Button>
      </CardContent>
    </Card>
  )
}
