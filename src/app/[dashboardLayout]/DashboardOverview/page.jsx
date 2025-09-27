"use client"

import { QuickActions } from "@/components/pages/QuickActions"
import { RecentProducts } from "@/components/pages/RecentProducts"
import { RecentUsers } from "@/components/pages/RecentUsers"
import { StatsGrid } from "@/components/pages/StatsGrid"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export function DashboardOverview() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
                    <p className="text-muted-foreground">Welcome back! Here's what's happening with your business.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Export Data</Button>
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add New
                    </Button>
                </div>
            </div>

            {/* Stats */}
            <StatsGrid />

            {/* Recent Data */}
            <div className="grid gap-6 lg:grid-cols-2">
                <RecentProducts />
                <RecentUsers />
            </div>

            {/* Quick Actions */}
            <QuickActions />
        </div>
    )
}
