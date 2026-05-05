"use client"

import { useState } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  DollarSign,
  Briefcase,
  Zap,
  ArrowRight,
} from "lucide-react"

interface ModuleSelectorProps {
  tenant: string
  userEmail: string
  onSelectModule: (module: string) => void
  onLogout: () => void
}

interface ModuleCard {
  id: string
  title: string
  type: "PLATFORM" | "MODULE"
  description: string
  status: "coming-soon" | "available"
  icon: React.ReactNode
}

const modules: ModuleCard[] = [
  {
    id: "overview",
    title: "Overview",
    type: "PLATFORM",
    description: "Cross-module metrics and quick snapshot of operations.",
    status: "available",
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  {
    id: "hrm",
    title: "Human Resources",
    type: "MODULE",
    description: "Employees, leave, time, payroll, scheduling, and lifecycle.",
    status: "available",
    icon: <Users className="w-5 h-5" />,
  },
  {
    id: "inventory",
    title: "Inventory",
    type: "MODULE",
    description: "Products, stock levels, and warehouse operations.",
    status: "coming-soon",
    icon: <Package className="w-5 h-5" />,
  },
  {
    id: "sales",
    title: "Sales",
    type: "MODULE",
    description: "Orders, customers, and revenue workflows.",
    status: "coming-soon",
    icon: <ShoppingCart className="w-5 h-5" />,
  },
  {
    id: "purchasing",
    title: "Purchasing",
    type: "MODULE",
    description: "Vendors, purchase orders, and inbound supply.",
    status: "coming-soon",
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    id: "accounting",
    title: "Accounting",
    type: "MODULE",
    description: "Invoices, journals, and financial reporting.",
    status: "coming-soon",
    icon: <DollarSign className="w-5 h-5" />,
  },
  {
    id: "jobs",
    title: "Job Management",
    type: "MODULE",
    description: "Work orders, sites, crew assignments, and job-linked time.",
    status: "available",
    icon: <Zap className="w-5 h-5" />,
  },
]

export function ModuleSelector({
  tenant,
  userEmail,
  onSelectModule,
  onLogout,
}: ModuleSelectorProps) {
  const [viewMode, setViewMode] = useState<"all" | "settings">("all")

  const availableModules = modules.filter((m) => m.status === "available")

  const renderModuleCard = (module: ModuleCard) => (
    <div
      key={module.id}
      className={`
        group relative border border-zinc-800 rounded-xl bg-[#161616] p-6
        ${module.status === "available" 
          ? "cursor-pointer hover:border-[#00d4c8]/50 hover:bg-zinc-800/30" 
          : "opacity-60 cursor-not-allowed"
        }
        transition-all duration-200
      `}
      onClick={() => {
        if (module.status === "available") {
          onSelectModule(module.id)
        }
      }}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${module.status === "available" ? "bg-[#00d4c8]/10 text-[#00d4c8]" : "bg-zinc-800 text-zinc-500"}`}>
            {module.icon}
          </div>
          <span className="text-[10px] uppercase tracking-widest font-medium text-zinc-500">
            {module.type}
          </span>
        </div>
        
        <div>
          <h3 className={`text-lg font-semibold ${module.status === "available" ? "text-white group-hover:text-[#00d4c8]" : "text-zinc-400"} transition-colors`}>
            {module.title}
          </h3>
          <p className="text-sm text-zinc-500 mt-1 leading-relaxed">{module.description}</p>
        </div>

        {module.status === "available" ? (
          <button className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00d4c8] group-hover:gap-2.5 transition-all">
            Open <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-zinc-800 text-zinc-500">
            Coming soon
          </span>
        )}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#0c0c0c] flex flex-col">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500">Tenant</p>
              <span className="inline-flex items-center px-2.5 py-0.5 mt-1 rounded-md bg-zinc-800/80 text-sm font-medium text-zinc-200">
                {tenant}
              </span>
            </div>

            <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "all" | "settings")}>
              <TabsList className="bg-zinc-800/50 border-0">
                <TabsTrigger 
                  value="all" 
                  className="text-sm data-[state=active]:bg-zinc-700 data-[state=active]:text-white text-zinc-400"
                >
                  All modules
                </TabsTrigger>
                <TabsTrigger 
                  value="settings" 
                  className="text-sm data-[state=active]:bg-zinc-700 data-[state=active]:text-white text-zinc-400"
                >
                  Settings
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-500">{userEmail}</span>
            <button
              onClick={onLogout}
              className="px-3 py-1.5 text-sm text-zinc-400 border border-zinc-700 hover:border-zinc-600 hover:text-white rounded-md transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        {viewMode === "all" ? (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-semibold font-[var(--font-heading)] tracking-tight text-white">Seraph Suite</h2>
              <p className="text-zinc-400 mt-2">
                Choose a module to open its workspace. Only modules enabled for{" "}
                <span className="font-medium text-white">{tenant}</span> are shown.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {modules.map((module) => renderModuleCard(module))}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-semibold font-[var(--font-heading)] tracking-tight text-white">Settings</h2>
              <p className="text-zinc-400 mt-2">Manage your workspace and preferences.</p>
            </div>

            <div className="border border-zinc-800 rounded-xl bg-[#161616] p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Tenant Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-3 border-b border-zinc-800">
                      <span className="text-sm text-zinc-500">Tenant Name</span>
                      <span className="text-sm font-medium text-white">{tenant}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-zinc-800">
                      <span className="text-sm text-zinc-500">Email</span>
                      <span className="text-sm font-medium text-white">{userEmail}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Enabled Modules</h3>
                  <div className="space-y-2">
                    {availableModules.map((module) => (
                      <div
                        key={module.id}
                        className="flex items-center justify-between p-3 bg-zinc-800/30 border border-zinc-800 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-1.5 rounded-md bg-[#00d4c8]/10 text-[#00d4c8]">
                            {module.icon}
                          </div>
                          <span className="text-sm text-white">{module.title}</span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs bg-green-500/10 text-green-400 border border-green-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                          Active
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
