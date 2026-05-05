"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  Users,
  Package,
  Briefcase,
  Calculator,
  ShoppingCart,
  DollarSign,
  Settings,
  Search,
  Bell,
  ChevronDown,
  LogOut,
  User,
  HelpCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DashboardModule } from "./modules/dashboard"
import { HRMModule } from "./modules/hrm"
import { InventoryModule } from "./modules/inventory"
import { JobsModule } from "./modules/jobs"
import { AccountingModule } from "./modules/accounting"
import { PurchasingModule } from "./modules/purchasing"
import { SalesModule } from "./modules/sales"
import { SettingsModule } from "./modules/settings"

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "hr", label: "HR", icon: Users },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "accounting", label: "Accounting", icon: Calculator },
  { id: "purchasing", label: "Purchasing", icon: ShoppingCart },
  { id: "sales", label: "Sales", icon: DollarSign },
  { id: "settings", label: "Settings", icon: Settings },
]

interface ERPAppProps {
  onShowOnboarding?: () => void
  selectedModule?: string
  tenant?: string
  userEmail?: string
  onLogout?: () => void
}

export function ERPApp({ onShowOnboarding, selectedModule = "dashboard", tenant = "Acme Corp", userEmail = "owner@acme.test", onLogout }: ERPAppProps) {
  const [activeModule, setActiveModule] = useState(selectedModule)

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":
        return <DashboardModule />
      case "hr":
        return <HRMModule />
      case "inventory":
        return <InventoryModule />
      case "jobs":
        return <JobsModule />
      case "accounting":
        return <AccountingModule />
      case "purchasing":
        return <PurchasingModule />
      case "sales":
        return <SalesModule />
      case "settings":
        return <SettingsModule />
      default:
        return <DashboardModule />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-sidebar flex flex-col">
        <div className="p-6 border-b border-border">
          <div>
            <p className="text-xs text-muted-foreground">Tenant</p>
            <h1 className="text-lg font-bold text-foreground">{tenant}</h1>
          </div>
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeModule === item.id
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveModule(item.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="p-4 border-t border-border space-y-2">
          {onShowOnboarding && (
            <button
              onClick={onShowOnboarding}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <HelpCircle className="h-5 w-5" />
              Onboarding
            </button>
          )}
          {onLogout && (
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-border bg-sidebar flex items-center justify-between px-6">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="pl-10 bg-secondary border-border"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-primary rounded-full" />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-secondary transition-colors">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${userEmail}`} />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <div className="text-left hidden sm:block">
                    <p className="text-xs text-muted-foreground">Signed in as</p>
                    <p className="text-sm font-medium">{userEmail}</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveModule("settings")}>
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {onLogout && (
                  <DropdownMenuItem onClick={onLogout} className="text-destructive">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {renderModule()}
        </main>
      </div>
    </div>
  )
}
