"use client"

import Link from "next/link"
import { LayoutDashboard, Package, Users, FolderOpen, Settings } from "lucide-react"
import { cn } from "@/lib/utils" // if you use shadcn/ui utility

const navigation = [
  { name: "Overview", href: "/", icon: LayoutDashboard, current: true },
  { name: "Categories", href: "/dashboardLayout/categories", icon: FolderOpen, current: false },
  { name: "Products", href: "/dashboardLayout/products", icon: Package, current: false },
  { name: "Users", href: "/dashboardLayout/user", icon: Users, current: false },
  { name: "Settings", href: "/settings", icon: Settings, current: false },
]

export function Sidebar() {
  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-64 lg:bg-card lg:border-r lg:border-border">
      {/* Logo / Header */}
      <div className="flex h-16 items-center px-6 border-b border-border">
        <h1 className="text-xl font-semibold text-foreground">Admin Dashboard</h1>
      </div>

      {/* Navigation */}
      <nav className="px-4 py-4 space-y-1">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              item.current
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  )
}
