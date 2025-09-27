"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"

export function DashboardProductCard({ product }) {
    return (
        <Card>
            <CardHeader className="flex items-center justify-between">
                <div>
                    <CardTitle>{product.productName}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">{product.description}</CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </CardHeader>

            <CardContent className="space-y-2">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Price: ${product.price.toFixed(2)}</span>
                    <Badge variant={product.stock > 0 ? "default" : "destructive"}>
                        {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                    </Badge>
                </div>

                <div className="flex flex-wrap gap-2 mt-2">
                    {product.images.map((img, idx) => (
                        <img key={idx} src={img} alt={product.productName} className="w-16 h-16 rounded-md object-cover" />
                    ))}
                </div>

                <div className="text-xs text-muted-foreground mt-2">Category ID: {product.categoryId}</div>

                <Button variant="outline" className="w-full mt-4 bg-transparent">
                    Edit Product
                </Button>
            </CardContent>
        </Card>
    )
}
