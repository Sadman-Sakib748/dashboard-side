"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal } from "lucide-react"

const recentProducts = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: "$199", status: "Active" },
  { id: 2, name: "Smart Watch", category: "Electronics", price: "$299", status: "Active" },
  { id: 3, name: "Coffee Maker", category: "Appliances", price: "$89", status: "Draft" },
  { id: 4, name: "Running Shoes", category: "Sports", price: "$129", status: "Active" },
  { id: 5, name: "Desk Lamp", category: "Furniture", price: "$45", status: "Active" },
]

export function RecentProducts() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Products</CardTitle>
          <CardDescription>Latest products added to your inventory</CardDescription>
        </div>
        <Button variant="ghost" size="sm">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentProducts.map((product) => (
            <div key={product.id} className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.category}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">{product.price}</span>
                <Badge variant={product.status === "Active" ? "default" : "secondary"}>{product.status}</Badge>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4 bg-transparent">
          View All Products
        </Button>
      </CardContent>
    </Card>
  )
}
