"use client"

import { DashboardProductCard } from "@/components/pages/DashboardProductCard"

export default function DashboardProducts() {
    const product = {
        productName: "Wireless Headphones",
        description:
            "High-quality wireless headphones with noise cancellation and long battery life.",
        price: 99.99,
        stock: 50,
        images: [
            "https://example.com/images/headphone1.jpg",
            "https://example.com/images/headphone2.jpg",
        ],
        categoryId: "67505f3bcae535a16f2829a2",
    }

    return (
        <div className="container mx-auto px-4 mt-10">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                <DashboardProductCard product={product} />
                <DashboardProductCard product={product} />
                <DashboardProductCard product={product} />
            </div>
        </div>
    )
}
