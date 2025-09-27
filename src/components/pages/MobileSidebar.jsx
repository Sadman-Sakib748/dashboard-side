"use client"

import { X, LayoutDashboard, Package, Users, FolderOpen, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigation = [
    { name: "Overview", href: "/", icon: LayoutDashboard, current: true },
    { name: "Categories", href: "/categories", icon: FolderOpen, current: false },
    { name: "Products", href: "/products", icon: Package, current: false },
    { name: "Users", href: "/users", icon: Users, current: false },
    { name: "Settings", href: "/settings", icon: Settings, current: false },
]

export function MobileSidebar({ sidebarOpen, setSidebarOpen }) {
    return (
        <div className={cn("fixed inset-0 z-50 lg:hidden", sidebarOpen ? "block" : "hidden")}>
            <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
            <div className="fixed inset-y-0 left-0 w-64 bg-card border-r border-border">
                <div className="flex h-16 items-center justify-between px-6">
                    <h1 className="text-xl font-semibold text-foreground">Admin Dashboard</h1>
                    <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
                <nav className="px-4 py-4">
                </nav>
            </div>
        </div>
    )
}
