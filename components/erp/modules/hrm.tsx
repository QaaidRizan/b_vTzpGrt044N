"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import {
  Users,
  CheckCircle,
  Calendar,
  Clock,
  DollarSign,
  FileText,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Building2,
  Briefcase,
  CalendarDays,
  CalendarClock,
  CalendarCheck,
  CalendarRange,
  Palmtree,
  Timer,
  Wallet,
  UserCog,
  Tag,
  Award,
  User,
  Pencil,
  Plus,
  X,
  ArrowLeft,
} from "lucide-react"

// Types
interface Employee {
  id: string
  name: string
  title: string
  department: string
  manager: string
  type: string
  status: "Active" | "Inactive" | "On Leave"
}

interface Department {
  code: string
  name: string
  parent: string
  manager: string
}

interface Position {
  code: string
  title: string
  department: string
  filled: number
  budget: number
  status: "active" | "inactive"
}

interface LeaveRequest {
  employee: string
  type: string
  dates: string
  days: number
  status: "Approved" | "Pending" | "Rejected"
  decidedBy: string
}

interface LifecycleCase {
  employee: string
  id: string
  type: string
  status: "Open" | "Closed"
  opened: string
}

interface ScheduleEntry {
  date: string
  scheduled: string
  status: string
  schedMin: number
  logged: string
  delta: string
}

// Sample Data
const employees: Employee[] = [
  { id: "001", name: "Rizmy Abdulla", title: "—", department: "—", manager: "—", type: "Full-time", status: "Active" },
  { id: "1", name: "Acme Owner", title: "General Manager", department: "Operations", manager: "—", type: "Full-time", status: "Active" },
  { id: "E-010", name: "Marcus Cho", title: "Engineering Manager", department: "Development", manager: "Acme Owner", type: "Full-time", status: "Active" },
  { id: "E-011", name: "Jordan Lee", title: "Software Engineer II", department: "Development", manager: "Marcus Cho", type: "Full-time", status: "Active" },
  { id: "E-012", name: "Sam Irving", title: "Software Engineer I", department: "Development", manager: "Marcus Cho", type: "Full-time", status: "Active" },
  { id: "E-013", name: "Taylor Kim", title: "Account Executive", department: "Revenue", manager: "Acme Owner", type: "Full-time", status: "Active" },
  { id: "E-014", name: "Nina Patel", title: "HR Business Partner", department: "People & Culture", manager: "Acme Owner", type: "Full-time", status: "Active" },
]

const departments: Department[] = [
  { code: "DEV", name: "Development", parent: "—", manager: "Marcus Cho" },
  { code: "OPS", name: "Operations", parent: "—", manager: "Acme Owner" },
  { code: "HR", name: "People & Culture", parent: "—", manager: "Nina Patel" },
  { code: "SALES", name: "Revenue", parent: "—", manager: "Taylor Kim" },
]

const positions: Position[] = [
  { code: "AE-1", title: "Account Executive", department: "Revenue", filled: 1, budget: 3, status: "active" },
  { code: "ENG-MGR", title: "Engineering Manager", department: "Development", filled: 1, budget: 2, status: "active" },
  { code: "GM-OPS", title: "General Manager", department: "Operations", filled: 1, budget: 1, status: "active" },
  { code: "HRBP", title: "HR Business Partner", department: "People & Culture", filled: 1, budget: 2, status: "active" },
  { code: "SWE-1", title: "Software Engineer I", department: "Development", filled: 1, budget: 6, status: "active" },
  { code: "SWE-2", title: "Software Engineer II", department: "Development", filled: 1, budget: 4, status: "active" },
]

const leaveRequests: LeaveRequest[] = [
  { employee: "Acme Owner", type: "Sick leave", dates: "Apr 26, 2026 – Apr 26, 2026", days: 1, status: "Approved", decidedBy: "Acme Owner" },
]

const lifecycleCases: LifecycleCase[] = [
  { employee: "Sam Irving", id: "E-012", type: "Onboarding", status: "Open", opened: "Apr 25, 2026" },
]

const scheduleEntries: ScheduleEntry[] = [
  { date: "2026-05-03", scheduled: "—", status: "", schedMin: 0, logged: "—", delta: "—" },
  { date: "2026-05-04", scheduled: "Jordan Lee · DAY", status: "draft", schedMin: 420, logged: "—", delta: "—" },
  { date: "2026-05-05", scheduled: "Jordan Lee · DAY", status: "draft", schedMin: 420, logged: "—", delta: "—" },
  { date: "2026-05-06", scheduled: "Jordan Lee · DAY", status: "draft", schedMin: 420, logged: "—", delta: "—" },
  { date: "2026-05-07", scheduled: "Jordan Lee · DAY", status: "draft", schedMin: 420, logged: "—", delta: "—" },
  { date: "2026-05-08", scheduled: "Jordan Lee · DAY", status: "draft", schedMin: 420, logged: "—", delta: "—" },
  { date: "2026-05-09", scheduled: "—", status: "", schedMin: 0, logged: "—", delta: "—" },
]

// Main navigation items (top priority)
const mainNavSections = [
  {
    title: "OVERVIEW",
    items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    title: "SCHEDULING",
    items: [
      { id: "work-calendar", label: "Work calendar setup", icon: CalendarDays },
      { id: "shifts", label: "Shifts", icon: CalendarClock },
      { id: "schedule", label: "Schedule", icon: CalendarCheck },
      { id: "operations-calendar", label: "Operations calendar", icon: CalendarRange },
    ],
  },
  {
    title: "ORGANIZATION",
    items: [
      { id: "employees", label: "Employees", icon: Users },
      { id: "departments", label: "Departments", icon: Building2 },
      { id: "positions", label: "Positions", icon: Briefcase },
    ],
  },
]

// Advanced navigation items
const advancedNavSections = [
  {
    title: "TIME & LEAVE",
    items: [
      { id: "leave", label: "Leave", icon: Palmtree },
      { id: "time", label: "Time", icon: Timer },
    ],
  },
  {
    title: "PAYROLL & HR",
    items: [
      { id: "payroll", label: "Payroll", icon: Wallet },
      { id: "lifecycle", label: "Lifecycle", icon: UserCog },
    ],
  },
  {
    title: "SETUP",
    items: [
      { id: "leave-types", label: "Leave types", icon: Tag },
      { id: "certification-types", label: "Certification types", icon: Award },
    ],
  },
  {
    title: "PERSONAL",
    items: [{ id: "my-profile", label: "My profile", icon: User }],
  },
]

interface HRMModuleProps {
  tenant?: string
  userEmail?: string
  onBackToModules?: () => void
  onLogout?: () => void
}

export function HRMModule({
  tenant = "Acme Corp",
  userEmail = "owner@acme.test",
  onBackToModules,
  onLogout,
}: HRMModuleProps) {
  // Check if user is an employee - they only see Operations Calendar
  const isEmployeeUser = tenant?.toLowerCase() === "em"
  const [activeSection, setActiveSection] = useState(isEmployeeUser ? "operations-calendar" : "dashboard")
  const [showNewEmployeeForm, setShowNewEmployeeForm] = useState(false)
  const [showNewDepartmentDialog, setShowNewDepartmentDialog] = useState(false)
  const [showNewPositionDialog, setShowNewPositionDialog] = useState(false)
  const [showNewLeaveRequest, setShowNewLeaveRequest] = useState(false)
  const [showNewTimeEntry, setShowNewTimeEntry] = useState(false)
  const [showNewPayPeriod, setShowNewPayPeriod] = useState(false)
  const [showLifecycleTemplates, setShowLifecycleTemplates] = useState(false)
  const [calendarMonth, setCalendarMonth] = useState(new Date(2026, 4, 1))

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <DashboardContent />
      case "employees":
        return showNewEmployeeForm ? (
          <NewEmployeeForm onBack={() => setShowNewEmployeeForm(false)} />
        ) : (
          <EmployeesContent onNewEmployee={() => setShowNewEmployeeForm(true)} />
        )
      case "departments":
        return (
          <DepartmentsContent
            showDialog={showNewDepartmentDialog}
            onShowDialog={setShowNewDepartmentDialog}
          />
        )
      case "positions":
        return (
          <PositionsContent
            showDialog={showNewPositionDialog}
            onShowDialog={setShowNewPositionDialog}
          />
        )
      case "work-calendar":
        return <WorkCalendarContent />
      case "shifts":
        return <ShiftsContent />
      case "schedule":
        return <ScheduleContent />
      case "operations-calendar":
        return (
          <OperationsCalendarContent
            month={calendarMonth}
            onMonthChange={setCalendarMonth}
            tenant={tenant}
          />
        )
      case "leave":
        return showNewLeaveRequest ? (
          <NewLeaveRequestForm onBack={() => setShowNewLeaveRequest(false)} />
        ) : (
          <LeaveContent onNewRequest={() => setShowNewLeaveRequest(true)} />
        )
      case "time":
        return showNewTimeEntry ? (
          <NewTimeEntryForm onBack={() => setShowNewTimeEntry(false)} />
        ) : (
          <TimeContent onNewEntry={() => setShowNewTimeEntry(true)} />
        )
      case "payroll":
        return showNewPayPeriod ? (
          <NewPayPeriodForm onBack={() => setShowNewPayPeriod(false)} />
        ) : (
          <PayrollContent onNewPayPeriod={() => setShowNewPayPeriod(true)} />
        )
      case "lifecycle":
        return showLifecycleTemplates ? (
          <LifecycleTemplatesContent onBack={() => setShowLifecycleTemplates(false)} />
        ) : (
          <LifecycleContent onShowTemplates={() => setShowLifecycleTemplates(true)} />
        )
      case "leave-types":
        return <LeaveTypesContent />
      case "certification-types":
        return <CertificationTypesContent />
      case "my-profile":
        return <MyProfileContent />
      default:
        return <DashboardContent />
    }
  }

  // Employee-only view - directly show Operations Calendar without sidebar
  if (isEmployeeUser) {
    return (
      <div className="flex h-screen bg-[#0c0c0c] text-zinc-100">
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Simple header for employee */}
          <header className="h-14 border-b border-zinc-800 flex items-center justify-between px-6 flex-shrink-0 bg-[#111111]">
            <div className="flex items-center gap-3">
              <CalendarRange className="h-5 w-5 text-[#00d4c8]" />
              <h1 className="text-lg font-semibold">My Schedule</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-zinc-400">{userEmail}</span>
              <button
                onClick={onLogout}
                className="px-3 py-1.5 text-sm font-medium text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-md transition-colors"
              >
                Sign out
              </button>
            </div>
          </header>
          
          {/* Operations Calendar Content */}
          <main className="flex-1 overflow-y-auto p-6">
            <OperationsCalendarContent
              month={calendarMonth}
              onMonthChange={setCalendarMonth}
              tenant={tenant}
            />
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-[#0c0c0c] text-zinc-100">
      {/* Sidebar */}
      <aside className="w-52 border-r border-zinc-800 bg-[#111111] flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-zinc-800">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Tenant</p>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-zinc-800/80 text-sm font-medium text-zinc-200">
            {tenant}
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <p className="px-2 py-2 text-[10px] uppercase tracking-widest font-semibold text-[#00d4c8]">
            HUMAN RESOURCES
          </p>
          
          {/* Main Navigation */}
          {mainNavSections.map((section) => (
            <div key={section.title} className="mb-2">
              <p className="px-2 py-1.5 text-[10px] uppercase tracking-widest font-medium text-zinc-500">
                {section.title}
              </p>
              {section.items.map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id)
                      setShowNewEmployeeForm(false)
                      setShowNewLeaveRequest(false)
                      setShowNewTimeEntry(false)
                      setShowNewPayPeriod(false)
                      setShowLifecycleTemplates(false)
                    }}
                    className={`w-full flex items-center gap-2.5 px-2 py-2 text-sm rounded-r-md transition-all duration-150 ${
                      isActive
                        ? "bg-zinc-800/60 text-white border-l-2 border-[#00d4c8] -ml-0.5 pl-[calc(0.5rem+2px)]"
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? "text-[#00d4c8]" : "text-zinc-500"}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                )
              })}
            </div>
          ))}
          
          {/* Divider */}
          <div className="my-4 mx-2 border-t border-zinc-800" />
          
          {/* Advanced Section */}
          <p className="px-2 py-2 text-[10px] uppercase tracking-widest font-semibold text-zinc-600">
            ADVANCED
          </p>
          
          {advancedNavSections.map((section) => (
            <div key={section.title} className="mb-2">
              <p className="px-2 py-1.5 text-[10px] uppercase tracking-widest font-medium text-zinc-500">
                {section.title}
              </p>
              {section.items.map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id)
                      setShowNewEmployeeForm(false)
                      setShowNewLeaveRequest(false)
                      setShowNewTimeEntry(false)
                      setShowNewPayPeriod(false)
                      setShowLifecycleTemplates(false)
                    }}
                    className={`w-full flex items-center gap-2.5 px-2 py-2 text-sm rounded-r-md transition-all duration-150 ${
                      isActive
                        ? "bg-zinc-800/60 text-white border-l-2 border-[#00d4c8] -ml-0.5 pl-[calc(0.5rem+2px)]"
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? "text-[#00d4c8]" : "text-zinc-500"}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                )
              })}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-12 border-b border-zinc-800 flex items-center justify-between px-4 bg-[#111111] flex-shrink-0">
          <div className="flex items-center gap-1">
            <button
              onClick={onBackToModules}
              className="px-3 py-1.5 text-sm text-zinc-400 hover:text-white hover:bg-zinc-800/60 rounded-md transition-colors"
            >
              All modules
            </button>
            <button
              onClick={() => setActiveSection("settings")}
              className="px-3 py-1.5 text-sm text-zinc-400 hover:text-white hover:bg-zinc-800/60 rounded-md transition-colors"
            >
              Settings
            </button>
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
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#0c0c0c] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">{renderContent()}</main>
      </div>
    </div>
  )
}

// Dashboard Content
function DashboardContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Human Resources</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Headcount, leave, and pending requests across your organization.
        </p>
      </div>

      {/* People Section */}
      <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6">
        <div className="flex justify-between items-start mb-5">
          <div>
            <p className="text-[10px] uppercase tracking-widest font-semibold text-[#00d4c8]">PEOPLE</p>
            <h2 className="text-lg font-semibold mt-0.5">Workforce snapshot</h2>
          </div>
          <p className="text-xs text-zinc-500">
            Live headcount and leave signals for your organization.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <MetricCard icon={<Users className="h-5 w-5" />} label="TOTAL HEADCOUNT" value="7" />
          <MetricCard icon={<CheckCircle className="h-5 w-5" />} label="ACTIVE EMPLOYEES" value="7" subtitle="Currently active status" />
          <MetricCard icon={<Calendar className="h-5 w-5" />} label="ON LEAVE TODAY" value="0" subtitle="Approved leave overlapping today" />
          <MetricCard icon={<Clock className="h-5 w-5" />} label="LEAVE NEEDS ACTION" value="1" subtitle="Pending approvals" />
        </div>
      </div>

      {/* Operations Section */}
      <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6">
        <div className="flex justify-between items-start mb-5">
          <div>
            <p className="text-[10px] uppercase tracking-widest font-semibold text-[#00d4c8]">OPERATIONS</p>
            <h2 className="text-lg font-semibold mt-0.5">Time, payroll & scheduling</h2>
          </div>
          <p className="text-xs text-zinc-500">
            What needs attention across day-to-day HR operations.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <MetricCard icon={<Clock className="h-5 w-5" />} label="TIME AWAITING APPROVAL" value="1" subtitle="Submitted entries" />
          <MetricCard icon={<FileText className="h-5 w-5" />} label="OPEN LIFECYCLE CASES" value="1" subtitle="Onboarding & offboarding" />
          <MetricCard icon={<DollarSign className="h-5 w-5" />} label="DRAFT PAYROLL RUNS" value="1" subtitle="Not yet posted" />
          <MetricCard icon={<Calendar className="h-5 w-5" />} label="SHIFTS THIS WEEK" value="5" subtitle="Sun–Sat (schedule week)" />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-2 gap-6">
        <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6">
          <h3 className="font-semibold">Headcount by status</h3>
          <p className="text-xs text-zinc-500 mb-4">Distribution across employment states</p>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-300">Active</span>
              <span className="text-sm text-zinc-500">7 · 100%</span>
            </div>
            <div className="h-2 bg-[#00d4c8] rounded-full" />
          </div>
        </div>

        <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6">
          <h3 className="font-semibold">Headcount by department</h3>
          <p className="text-xs text-zinc-500 mb-4">Largest teams first — check coverage at a glance</p>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-300">Development</span>
                <span className="text-sm text-zinc-500">3 · 100%</span>
              </div>
              <div className="h-2 bg-[#00d4c8] rounded-full mt-1" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-300">Operations</span>
                <span className="text-sm text-zinc-500">1 · 33%</span>
              </div>
              <div className="h-2 bg-[#00d4c8]/60 rounded-full mt-1 w-1/3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ icon, label, value, subtitle }: { icon: React.ReactNode; label: string; value: string; subtitle?: string }) {
  return (
    <div className="border border-zinc-800 rounded-xl p-4 bg-[#0c0c0c]/50 hover:bg-zinc-800/30 transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-zinc-800 rounded-lg text-zinc-400">{icon}</div>
        <p className="text-[10px] uppercase tracking-wider font-medium text-zinc-500">{label}</p>
      </div>
      <p className="text-3xl font-semibold tracking-tight">{value}</p>
      {subtitle && <p className="text-xs text-zinc-500 mt-1">{subtitle}</p>}
    </div>
  )
}

// Employees Content
function EmployeesContent({ onNewEmployee }: { onNewEmployee: () => void }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Employees</h1>
          <p className="text-sm text-zinc-400 mt-1">Your workforce directory with departments, managers, and employment status.</p>
        </div>
        <button 
          onClick={onNewEmployee}
          className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors"
        >
          New employee
        </button>
      </div>

      <div className="border-t border-zinc-800 pt-6 flex-1 flex flex-col min-h-0">
        <div className="flex gap-3 mb-6">
          <Input 
            placeholder="Search by number or title" 
            className="w-64 bg-zinc-900 border-zinc-800 text-sm placeholder:text-zinc-600 focus:border-[#00d4c8]/50 focus:ring-[#00d4c8]/20" 
          />
          <Select defaultValue="any-dept">
            <SelectTrigger className="w-40 bg-zinc-900 border-zinc-800 text-sm">
              <SelectValue placeholder="Any department" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800">
              <SelectItem value="any-dept">Any department</SelectItem>
              <SelectItem value="dev">Development</SelectItem>
              <SelectItem value="ops">Operations</SelectItem>
              <SelectItem value="hr">People & Culture</SelectItem>
              <SelectItem value="sales">Revenue</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="any-status">
            <SelectTrigger className="w-32 bg-zinc-900 border-zinc-800 text-sm">
              <SelectValue placeholder="Any status" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800">
              <SelectItem value="any-status">Any status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="any-type">
            <SelectTrigger className="w-32 bg-zinc-900 border-zinc-800 text-sm">
              <SelectValue placeholder="Any type" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800">
              <SelectItem value="any-type">Any type</SelectItem>
              <SelectItem value="full-time">Full-time</SelectItem>
              <SelectItem value="part-time">Part-time</SelectItem>
              <SelectItem value="contractor">Contractor</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">#</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Name</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Title</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Department</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Manager</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Type</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Status</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-colors">
                  <td className="py-3 px-4">
                    <span className="font-mono text-xs bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">{emp.id}</span>
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-white">{emp.name}</td>
                  <td className="py-3 px-4 text-sm text-zinc-300">{emp.title}</td>
                  <td className="py-3 px-4">
                    {emp.department !== "—" ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-zinc-800 text-zinc-300">
                        {emp.department}
                      </span>
                    ) : (
                      <span className="text-sm text-zinc-500">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-sm text-zinc-400">{emp.manager}</td>
                  <td className="py-3 px-4 text-sm text-zinc-400">{emp.type}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs bg-green-500/10 text-green-400 border border-green-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      {emp.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-700 rounded transition-colors">
                      <Pencil className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// New Employee Form
function NewEmployeeForm({ onBack }: { onBack: () => void }) {
  return (
    <div className="max-w-2xl">
      <button onClick={onBack} className="text-sm text-zinc-400 hover:text-white mb-4 flex items-center gap-1">
        <ChevronLeft className="h-4 w-4" /> Back to employees
      </button>
      
      <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">New employee</h1>
      <p className="text-sm text-zinc-400 mt-1 mb-6">Link a user profile to an employee record.</p>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6 space-y-6">
        <div>
          <h3 className="font-semibold mb-1">Profile & assignment</h3>
          <p className="text-xs text-zinc-500 mb-4">Link a user profile and define role, department, and reporting line.</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Profile</label>
              <Select>
                <SelectTrigger className="bg-zinc-900 border-zinc-800">
                  <SelectValue placeholder="Select a user..." />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="user1">User 1</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Employee number</label>
              <Input className="bg-zinc-900 border-zinc-800" />
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Job title</label>
              <Input className="bg-zinc-900 border-zinc-800" />
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Department</label>
              <Select>
                <SelectTrigger className="bg-zinc-900 border-zinc-800">
                  <SelectValue placeholder="Unassigned" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  {departments.map(d => <SelectItem key={d.code} value={d.code}>{d.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <label className="text-sm text-zinc-400 block mb-1.5">Manager</label>
              <Select>
                <SelectTrigger className="bg-zinc-900 border-zinc-800">
                  <SelectValue placeholder="No manager" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="none">No manager</SelectItem>
                  {employees.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-6 flex-1 flex flex-col min-h-0">
          <h3 className="font-semibold mb-1">Employment</h3>
          <p className="text-xs text-zinc-500 mb-4">Contract type, status, and key dates for HR records.</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Employment type</label>
              <Select defaultValue="full-time">
                <SelectTrigger className="bg-zinc-900 border-zinc-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contractor">Contractor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Status</label>
              <Select defaultValue="active">
                <SelectTrigger className="bg-zinc-900 border-zinc-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Hire date</label>
              <Input type="date" defaultValue="2026-05-04" className="bg-zinc-900 border-zinc-800" />
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Termination date</label>
              <Input type="date" placeholder="mm/dd/yyyy" className="bg-zinc-900 border-zinc-800" />
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-6 flex justify-center">
          <button className="px-6 py-2.5 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
            Create employee
          </button>
        </div>
      </div>
    </div>
  )
}

// Departments Content
function DepartmentsContent({ showDialog, onShowDialog }: { showDialog: boolean; onShowDialog: (show: boolean) => void }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Departments</h1>
          <p className="text-sm text-zinc-400 mt-1">Organize your workforce into departments with managers and parents.</p>
        </div>
        <button 
          onClick={() => onShowDialog(true)}
          className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors"
        >
          New department
        </button>
      </div>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Code</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Name</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Parent</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Manager</th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept.code} className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-colors">
                <td className="py-3 px-4">
                  <span className="font-mono text-xs bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">{dept.code}</span>
                </td>
                <td className="py-3 px-4 text-sm font-medium text-white">{dept.name}</td>
                <td className="py-3 px-4 text-sm text-zinc-500">{dept.parent}</td>
                <td className="py-3 px-4 text-sm text-[#00d4c8]">{dept.manager}</td>
                <td className="py-3 px-4">
                  <button className="px-3 py-1 text-sm text-zinc-400 hover:text-white hover:bg-zinc-700 rounded transition-colors">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={showDialog} onOpenChange={onShowDialog}>
        <DialogContent className="bg-[#161616] border-zinc-800 text-zinc-100">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">New department</DialogTitle>
            <p className="text-sm text-zinc-500">Use short codes (e.g. ENG, OPS) so they fit tables and reports.</p>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Code</label>
                <Input className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]" />
              </div>
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Name</label>
                <Input className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Parent</label>
                <Select>
                  <SelectTrigger className="bg-zinc-900 border-zinc-700">
                    <SelectValue placeholder="None" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800">
                    <SelectItem value="none">None</SelectItem>
                    {departments.map(d => <SelectItem key={d.code} value={d.code}>{d.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Manager</label>
                <Select>
                  <SelectTrigger className="bg-zinc-900 border-zinc-700">
                    <SelectValue placeholder="Unassigned" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800">
                    <SelectItem value="unassigned">Unassigned</SelectItem>
                    {employees.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="ghost" onClick={() => onShowDialog(false)} className="text-zinc-400 hover:text-white">
                Cancel
              </Button>
              <button className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
                Create
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Positions Content
function PositionsContent({ showDialog, onShowDialog }: { showDialog: boolean; onShowDialog: (show: boolean) => void }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Positions</h1>
          <p className="text-sm text-zinc-400 mt-1">Job catalog, headcount budgets, and reporting structure.</p>
        </div>
        <button 
          onClick={() => onShowDialog(true)}
          className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors"
        >
          New position
        </button>
      </div>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Code</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Title</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Department</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Filled / budget</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Status</th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {positions.map((pos) => (
              <tr key={pos.code} className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-colors">
                <td className="py-3 px-4">
                  <span className="font-mono text-xs bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">{pos.code}</span>
                </td>
                <td className="py-3 px-4 text-sm font-medium text-white">{pos.title}</td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-zinc-800 text-zinc-300">
                    {pos.department}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm text-zinc-300">{pos.filled} / {pos.budget}</span>
                    <div className="w-20 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#00d4c8] rounded-full" 
                        style={{ width: `${(pos.filled / pos.budget) * 100}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs bg-green-500/10 text-green-400 border border-green-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    active
                  </span>
                </td>
                <td className="py-3 px-4">
                  <button className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-700 rounded transition-colors">
                    <Pencil className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={showDialog} onOpenChange={onShowDialog}>
        <DialogContent className="bg-[#161616] border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">New position</DialogTitle>
            <p className="text-sm text-zinc-500">Job catalog entry with optional department and reporting line.</p>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Code</label>
                <Input className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]" />
              </div>
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Title</label>
                <Input className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]" />
              </div>
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Department</label>
              <Select>
                <SelectTrigger className="bg-zinc-900 border-zinc-700">
                  <SelectValue placeholder="—" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  {departments.map(d => <SelectItem key={d.code} value={d.code}>{d.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Reports to position</label>
              <Select>
                <SelectTrigger className="bg-zinc-900 border-zinc-700">
                  <SelectValue placeholder="—" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  {positions.map(p => <SelectItem key={p.code} value={p.code}>{p.title}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Headcount budget</label>
                <Input type="number" className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]" />
              </div>
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Status</label>
                <Select defaultValue="active">
                  <SelectTrigger className="bg-zinc-900 border-zinc-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800">
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Job level / grade</label>
              <Input placeholder="e.g. L3, IC4" className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]" />
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Description</label>
              <Textarea className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8] min-h-20" />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="ghost" onClick={() => onShowDialog(false)} className="text-zinc-400 hover:text-white">
                Cancel
              </Button>
              <button className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
                Create
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Work Calendar Content
function WorkCalendarContent() {
  const [calendars] = useState([
    { name: "test", isDefault: false },
    { name: "US Corporate", isDefault: true },
  ])
  const [holidays] = useState([
    { date: "2026-01-01", name: "New Year's Day" },
    { date: "2026-07-04", name: "Independence Day" },
    { date: "2026-12-25", name: "Christmas Day" },
  ])

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Work calendar setup</h1>
        <p className="text-sm text-zinc-400 mt-1">Tenant holidays and paid-day flags for schedule generation.</p>
      </div>

      <div className="border-t border-zinc-800 pt-6 flex-1 flex flex-col min-h-0">
        <div className="grid grid-cols-2 gap-8">
          {/* Calendars */}
          <div>
            <h3 className="font-semibold mb-4">Calendars</h3>
            <div className="space-y-2 mb-4">
              {calendars.map(cal => (
                <div key={cal.name} className="flex items-center gap-2 text-sm">
                  <span className={cal.isDefault ? "text-white" : "text-[#00d4c8]"}>{cal.name}</span>
                  {cal.isDefault && <span className="text-xs text-zinc-500">(default)</span>}
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">New calendar name</label>
                <Input className="bg-zinc-900 border-zinc-800" />
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="default" className="border-zinc-700" />
                <label htmlFor="default" className="text-sm text-zinc-400">Set as default</label>
              </div>
              <button className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
                Add calendar
              </button>
            </div>
          </div>

          {/* Holidays */}
          <div>
            <h3 className="font-semibold mb-4">Holidays (US Corporate)</h3>
            <div className="space-y-2 mb-4">
              {holidays.map(h => (
                <div key={h.date} className="flex items-center justify-between text-sm">
                  <span className="text-zinc-300">{h.date} — {h.name}</span>
                  <button className="text-[#00d4c8] hover:text-[#00bfb5] text-xs">Remove</button>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Date</label>
                <Input type="date" defaultValue="2026-05-04" className="bg-zinc-900 border-zinc-800" />
              </div>
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Name</label>
                <Input className="bg-zinc-900 border-zinc-800" />
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="paid" defaultChecked className="border-zinc-700" />
                <label htmlFor="paid" className="text-sm text-zinc-400">Paid day</label>
              </div>
              <button className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
                Add holiday
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Shifts Content
function ShiftsContent() {
  const [shifts] = useState([
    { code: "DAY", time: "09:00-17:00", break: 60 },
    { code: "EARLY", time: "07:00-15:00", break: 30 },
    { code: "TestShift", time: "09:00-17:00", break: 10 },
  ])
  const [patterns] = useState([
    { name: "Mon-Fri day office" },
    { name: "test pattern" },
  ])

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Shifts & patterns</h1>
        <p className="text-sm text-zinc-400 mt-1">Shift templates and reusable weekly grids for roster generation.</p>
      </div>

      <div className="border-t border-zinc-800 pt-6 flex-1 flex flex-col min-h-0">
        <div className="grid grid-cols-2 gap-8">
          {/* Shift Templates */}
          <div>
            <h3 className="font-semibold mb-4">Shift templates</h3>
            <div className="space-y-1 mb-4">
              {shifts.map(s => (
                <p key={s.code} className="text-sm">
                  <span className="text-[#00d4c8]">{s.code}</span>: {s.time}, break {s.break}m
                </p>
              ))}
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-zinc-400 block mb-1.5">Code</label>
                  <Input className="bg-zinc-900 border-zinc-800" />
                </div>
                <div>
                  <label className="text-sm text-zinc-400 block mb-1.5">Name</label>
                  <Input className="bg-zinc-900 border-zinc-800" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-zinc-400 block mb-1.5">Start</label>
                  <Input defaultValue="09:00" className="bg-zinc-900 border-zinc-800" />
                </div>
                <div>
                  <label className="text-sm text-zinc-400 block mb-1.5">End</label>
                  <Input defaultValue="17:00" className="bg-zinc-900 border-zinc-800" />
                </div>
              </div>
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Break (min)</label>
                <Input type="number" defaultValue="0" className="bg-zinc-900 border-zinc-800 w-32" />
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="midnight" className="border-zinc-700" />
                <label htmlFor="midnight" className="text-sm text-zinc-400">Crosses midnight</label>
              </div>
              <button className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
                Add template
              </button>
            </div>
          </div>

          {/* Weekly Patterns */}
          <div>
            <h3 className="font-semibold mb-4">Weekly patterns</h3>
            <div className="space-y-1 mb-4">
              {patterns.map(p => (
                <p key={p.name} className="text-sm text-[#00d4c8]">{p.name}</p>
              ))}
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Pattern name</label>
                <Input className="bg-zinc-900 border-zinc-800" />
              </div>
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                <div key={day} className="flex items-center gap-3">
                  <span className="text-sm text-zinc-400 w-10">{day}</span>
                  <Select defaultValue="off">
                    <SelectTrigger className="bg-zinc-900 border-zinc-800 flex-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-zinc-800">
                      <SelectItem value="off">Off</SelectItem>
                      <SelectItem value="day">DAY</SelectItem>
                      <SelectItem value="early">EARLY</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              ))}
              <button className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors mt-2">
                Save weekly pattern
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Schedule Content
function ScheduleContent() {
  return (
    <div className="h-full flex flex-col">
      <div>
        <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Schedule</h1>
        <p className="text-sm text-zinc-400 mt-1">Materialized roster, pattern generation, publish, and variance vs time entries.</p>
      </div>

      <div className="border-t border-zinc-800 pt-6 flex-1 flex flex-col min-h-0">
        <div className="flex items-center gap-4 mb-6">
          <div>
            <p className="text-xs text-zinc-500 mb-1">Week starting (Sun)</p>
            <Input type="date" defaultValue="2026-05-03" className="bg-zinc-900 border-zinc-800 w-40" />
          </div>
          <button className="px-4 py-2 text-sm font-medium text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors">
            Generate from patterns
          </button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors">
            Publish week
          </button>
        </div>

        <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Date</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Scheduled</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Status</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Sched min</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Logged</th>
                <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Δ</th>
              </tr>
            </thead>
            <tbody>
              {scheduleEntries.map((entry) => (
                <tr key={entry.date} className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-colors">
                  <td className="py-3 px-4 text-sm text-zinc-300">{entry.date}</td>
                  <td className="py-3 px-4 text-sm text-zinc-300">{entry.scheduled}</td>
                  <td className="py-3 px-4 text-sm text-zinc-500">{entry.status}</td>
                  <td className="py-3 px-4 text-sm text-zinc-300">{entry.schedMin || "—"}</td>
                  <td className="py-3 px-4 text-sm text-zinc-500">{entry.logged}</td>
                  <td className="py-3 px-4 text-sm text-zinc-500">{entry.delta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// Operations Calendar Types
interface Shift {
  id: string
  employeeName: string
  department: string
  shiftType: "full" | "half" | "hourly" | "leave"
  startTime: string
  endTime: string
  date: string
  color: string
}

// Sample shift data
const initialShifts: Shift[] = [
  { id: "1", employeeName: "Marcus Cho", department: "Development", shiftType: "full", startTime: "08:00", endTime: "17:00", date: "2026-05-04", color: "#3b82f6" },
  { id: "2", employeeName: "Jordan Lee", department: "Development", shiftType: "full", startTime: "09:00", endTime: "18:00", date: "2026-05-04", color: "#22c55e" },
  { id: "3", employeeName: "Sam Irving", department: "Development", shiftType: "half", startTime: "08:00", endTime: "12:00", date: "2026-05-04", color: "#8b5cf6" },
  { id: "4", employeeName: "Taylor Kim", department: "Revenue", shiftType: "full", startTime: "08:00", endTime: "17:00", date: "2026-05-05", color: "#f59e0b" },
  { id: "5", employeeName: "Nina Patel", department: "People & Culture", shiftType: "full", startTime: "09:00", endTime: "18:00", date: "2026-05-06", color: "#ec4899" },
  { id: "6", employeeName: "Acme Owner", department: "Operations", shiftType: "leave", startTime: "08:00", endTime: "17:00", date: "2026-05-07", color: "#ef4444" },
  { id: "7", employeeName: "Marcus Cho", department: "Development", shiftType: "full", startTime: "08:00", endTime: "17:00", date: "2026-05-08", color: "#3b82f6" },
  { id: "8", employeeName: "Jordan Lee", department: "Development", shiftType: "half", startTime: "13:00", endTime: "17:00", date: "2026-05-09", color: "#22c55e" },
]

// Operations Calendar Content
function OperationsCalendarContent({ month, onMonthChange, tenant }: { month: Date; onMonthChange: (d: Date) => void; tenant?: string }) {
  // Role check: "em" = employee (can view, edit own shifts, but cannot delete)
  const isEmployee = tenant?.toLowerCase() === "em"
  const [shifts, setShifts] = useState<Shift[]>(initialShifts)
  const [showFullDay, setShowFullDay] = useState(true)
  const [showHalfDay, setShowHalfDay] = useState(true)
  const [showHourly, setShowHourly] = useState(true)
  const [showLeave, setShowLeave] = useState(true)
  const [showAddShiftPanel, setShowAddShiftPanel] = useState(false)
  const [showGanttPanel, setShowGanttPanel] = useState(false)
  const [showProfilePanel, setShowProfilePanel] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedEmployee, setSelectedEmployee] = useState<Shift | null>(null)
  const [hoveredDay, setHoveredDay] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)
  
  // Edit mode states
  const [isEditingShift, setIsEditingShift] = useState(false)
  const [editStartTime, setEditStartTime] = useState("")
  const [editEndTime, setEditEndTime] = useState("")
  const [editShiftType, setEditShiftType] = useState<"full" | "half" | "hourly" | "leave">("full")
  const [editDate, setEditDate] = useState("")

  useEffect(() => {
    setMounted(true)
  }, [])
  
  // Initialize edit form when employee is selected
  useEffect(() => {
    if (selectedEmployee) {
      setEditStartTime(selectedEmployee.startTime)
      setEditEndTime(selectedEmployee.endTime)
      setEditShiftType(selectedEmployee.shiftType)
      setEditDate(selectedEmployee.date)
    }
  }, [selectedEmployee])

  // Form states
  const [newShiftEmployee, setNewShiftEmployee] = useState("")
  const [newShiftDepartment, setNewShiftDepartment] = useState("")
  const [newShiftType, setNewShiftType] = useState<"full" | "half">("full")
  const [newShiftStartTime, setNewShiftStartTime] = useState("08:00")
  const [newShiftEndTime, setNewShiftEndTime] = useState("17:00")

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay()
  const weeks: (number | null)[][] = []
  let week: (number | null)[] = Array(firstDay).fill(null)
  
  for (let day = 1; day <= daysInMonth; day++) {
    week.push(day)
    if (week.length === 7) {
      weeks.push(week)
      week = []
    }
  }
  if (week.length > 0) {
    while (week.length < 7) week.push(null)
    weeks.push(week)
  }

  const getShiftsForDay = (day: number) => {
    const dateStr = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return shifts.filter(s => {
      if (s.date !== dateStr) return false
      if (s.shiftType === "full" && !showFullDay) return false
      if (s.shiftType === "half" && !showHalfDay) return false
      if (s.shiftType === "hourly" && !showHourly) return false
      if (s.shiftType === "leave" && !showLeave) return false
      return true
    })
  }

  const handleAddShift = (day: number) => {
    const dateObj = new Date(month.getFullYear(), month.getMonth(), day)
    setSelectedDate(dateObj)
    setShowAddShiftPanel(true)
    setShowGanttPanel(false)
    setShowProfilePanel(false)
  }

  const handleDayClick = (day: number) => {
    const dateObj = new Date(month.getFullYear(), month.getMonth(), day)
    setSelectedDate(dateObj)
    setShowGanttPanel(true)
    setShowAddShiftPanel(false)
    setShowProfilePanel(false)
  }

  const handleEmployeeClick = (shift: Shift) => {
    setSelectedEmployee(shift)
    setShowProfilePanel(true)
    setShowGanttPanel(false)
  }

  const handleBackToGantt = () => {
    setShowProfilePanel(false)
    setShowGanttPanel(true)
    setIsEditingShift(false)
  }
  
  const handleUpdateShift = () => {
    if (!selectedEmployee) return
    
    setShifts(prev => prev.map(shift => 
      shift.id === selectedEmployee.id 
        ? { ...shift, startTime: editStartTime, endTime: editEndTime, shiftType: editShiftType, date: editDate }
        : shift
    ))
    
    // Update the selected employee reference
    setSelectedEmployee(prev => prev ? { ...prev, startTime: editStartTime, endTime: editEndTime, shiftType: editShiftType, date: editDate } : null)
    
    // Update selected date if date changed
    if (editDate !== selectedEmployee.date) {
      const [year, month, day] = editDate.split("-").map(Number)
      setSelectedDate(new Date(year, month - 1, day))
    }
    
    setIsEditingShift(false)
  }
  
  const handleDeleteShift = () => {
    if (!selectedEmployee) return
    
    setShifts(prev => prev.filter(shift => shift.id !== selectedEmployee.id))
    setShowProfilePanel(false)
    setShowGanttPanel(true)
    setSelectedEmployee(null)
  }

  const handleSubmitShift = () => {
    if (!selectedDate || !newShiftEmployee) return
    
    const colors = ["#3b82f6", "#22c55e", "#8b5cf6", "#f59e0b", "#ec4899", "#06b6d4", "#84cc16"]
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    
    const newShift: Shift = {
      id: Date.now().toString(),
      employeeName: newShiftEmployee,
      department: newShiftDepartment || "General",
      shiftType: newShiftType,
      startTime: newShiftStartTime,
      endTime: newShiftEndTime,
      date: `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`,
      color: randomColor,
    }
    
    setShifts([...shifts, newShift])
    setShowAddShiftPanel(false)
    setNewShiftEmployee("")
    setNewShiftDepartment("")
    setNewShiftType("full")
    setNewShiftStartTime("08:00")
    setNewShiftEndTime("17:00")
  }

  const closeAllPanels = () => {
    setShowAddShiftPanel(false)
    setShowGanttPanel(false)
    setShowProfilePanel(false)
    setSelectedDate(null)
    setSelectedEmployee(null)
  }

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase()
  }

  const timeToPixels = (time: string, totalWidth: number) => {
    const [hours, minutes] = time.split(":").map(Number)
    const startHour = 6
    const endHour = 22
    const totalHours = endHour - startHour
    const currentHours = hours - startHour + minutes / 60
    return (currentHours / totalHours) * totalWidth
  }

  const getDayOfWeek = (date: Date) => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    return days[date.getDay()]
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Operations calendar</h1>
            <p className="text-sm text-zinc-400 mt-1">Shifts, leave, time, and holidays in one month view.</p>
          </div>
          <div className="flex items-center gap-4">
            {/* Legend */}
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-blue-500" />
                <span className="text-zinc-400">Full Day</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-amber-500" />
                <span className="text-zinc-400">Half Day</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-purple-500" />
                <span className="text-zinc-400">Hourly</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-red-500" />
                <span className="text-zinc-400">Leave</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onMonthChange(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
              className="p-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-md transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-semibold px-4 min-w-[180px] text-center">
              {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </span>
            <button
              onClick={() => onMonthChange(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
              className="p-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-md transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox 
                checked={showFullDay} 
                onCheckedChange={(checked) => setShowFullDay(checked === true)}
                className="border-blue-500 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500" 
              /> 
              <span className="text-zinc-400">Full Day</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox 
                checked={showHalfDay} 
                onCheckedChange={(checked) => setShowHalfDay(checked === true)}
                className="border-amber-500 data-[state=checked]:bg-amber-500 data-[state=checked]:border-amber-500" 
              /> 
              <span className="text-zinc-400">Half Day</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox 
                checked={showHourly} 
                onCheckedChange={(checked) => setShowHourly(checked === true)}
                className="border-purple-500 data-[state=checked]:bg-purple-500 data-[state=checked]:border-purple-500" 
              /> 
              <span className="text-zinc-400">Hourly</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox 
                checked={showLeave} 
                onCheckedChange={(checked) => setShowLeave(checked === true)}
                className="border-red-500 data-[state=checked]:bg-red-500 data-[state=checked]:border-red-500" 
              /> 
              <span className="text-zinc-400">Leave</span>
            </label>
          </div>
        </div>

        <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden">
          <div className="grid grid-cols-7 border-b border-zinc-800">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="p-3 text-xs uppercase tracking-wider font-medium text-zinc-500 text-center">
                {d}
              </div>
            ))}
          </div>
          {weeks.map((wk, i) => (
            <div key={i} className="grid grid-cols-7 border-b border-zinc-800/50 last:border-b-0">
              {wk.map((day, j) => {
                const isFriday = j === 5
                const isSaturday = j === 6
                const dayShifts = day ? getShiftsForDay(day) : []
                const isHovered = hoveredDay === day
                
                return (
                  <div 
                    key={j}
                    onMouseEnter={() => day && setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    onClick={() => day && handleDayClick(day)}
                    className={`min-h-28 p-2 border-r border-zinc-800/50 last:border-r-0 relative group cursor-pointer ${
                      isFriday || isSaturday ? "bg-[#00d4c8]/5" : ""
                    } ${day ? "hover:bg-zinc-800/30" : ""} transition-colors`}
                  >
                    {day && (
                      <>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-medium ${isFriday || isSaturday ? "text-[#00d4c8]" : "text-zinc-400"}`}>
                            {String(day).padStart(2, "0")}
                          </span>
                          {isHovered && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                handleAddShift(day)
                              }}
                              className="p-1 bg-[#00d4c8] rounded-md hover:bg-[#00bfb5] transition-colors"
                            >
                              <Plus className="h-3 w-3 text-black" />
                            </button>
                          )}
                        </div>
                        
                        {/* Shift pills */}
                        <div className="mt-2 space-y-1">
                          {dayShifts.slice(0, 3).map((shift) => (
                            <div
                              key={shift.id}
                              className={`px-2 py-0.5 rounded text-[10px] font-medium truncate ${
                                shift.shiftType === "full" 
                                  ? "bg-blue-500/20 text-blue-400 border-l-2 border-blue-500" 
                                  : shift.shiftType === "half"
                                  ? "bg-amber-500/20 text-amber-400 border-l-2 border-amber-500"
                                  : shift.shiftType === "hourly"
                                  ? "bg-purple-500/20 text-purple-400 border-l-2 border-purple-500"
                                  : "bg-red-500/20 text-red-400 border-l-2 border-red-500"
                              }`}
                            >
                              {shift.employeeName.split(" ")[0]}
                            </div>
                          ))}
                          {dayShifts.length > 3 && (
                            <div className="text-[10px] text-zinc-500 px-2">
                              +{dayShifts.length - 3} more
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Panels rendered via portal */}
      {mounted && createPortal(
        <>
          {/* Backdrop */}
          {(showAddShiftPanel || showGanttPanel || showProfilePanel) && (
            <div 
              className="fixed inset-0 bg-black/50"
              style={{ zIndex: 9998 }}
              onClick={closeAllPanels}
            />
          )}

      {/* Add Shift Side Panel */}
      {showAddShiftPanel && selectedDate && (
        <div className="fixed top-0 right-0 h-full w-96 bg-[#1a1a1a] border-l border-zinc-800 shadow-2xl" style={{ zIndex: 9999 }}>
          <div className="flex items-center justify-between p-4 border-b border-zinc-800">
            <h2 className="text-lg font-semibold">Add Shift</h2>
            <button onClick={closeAllPanels} className="p-1 hover:bg-zinc-800 rounded-md">
              <X className="h-5 w-5 text-zinc-400" />
            </button>
          </div>
          <div className="p-4 space-y-4">
            <div className="text-sm text-zinc-400 mb-4">
              {selectedDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Employee name</label>
              <Input 
                value={newShiftEmployee}
                onChange={(e) => setNewShiftEmployee(e.target.value)}
                placeholder="Enter employee name"
                className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Department</label>
              <Input 
                value={newShiftDepartment}
                onChange={(e) => setNewShiftDepartment(e.target.value)}
                placeholder="Enter department"
                className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Shift type</label>
              <Select value={newShiftType} onValueChange={(v: "full" | "half") => setNewShiftType(v)}>
                <SelectTrigger className="bg-zinc-900 border-zinc-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-700">
                  <SelectItem value="full">Full Day</SelectItem>
                  <SelectItem value="half">Half Day</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Start time</label>
                <Input 
                  type="time"
                  value={newShiftStartTime}
                  onChange={(e) => setNewShiftStartTime(e.target.value)}
                  className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">End time</label>
                <Input 
                  type="time"
                  value={newShiftEndTime}
                  onChange={(e) => setNewShiftEndTime(e.target.value)}
                  className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]"
                />
              </div>
            </div>
            
            <button
              onClick={handleSubmitShift}
              disabled={!newShiftEmployee}
              className="w-full mt-6 px-4 py-2.5 text-sm font-semibold text-black bg-white hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              Add Shift
            </button>
          </div>
        </div>
      )}

      {/* Gantt Chart Side Panel */}
      {showGanttPanel && selectedDate && (
        <div className="fixed top-0 right-0 h-full w-[600px] bg-[#1a1a1a] border-l border-zinc-800 shadow-2xl overflow-y-auto" style={{ zIndex: 9999 }}>
          <div className="flex items-center justify-between p-4 border-b border-zinc-800">
            <div>
              <h2 className="text-lg font-semibold">Shift Schedule</h2>
              <p className="text-sm text-zinc-400">
                {selectedDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
              </p>
            </div>
            <button onClick={closeAllPanels} className="p-1 hover:bg-zinc-800 rounded-md">
              <X className="h-5 w-5 text-zinc-400" />
            </button>
          </div>
          
          <div className="p-4">
            {/* Time axis */}
            <div className="flex items-center mb-4 pl-28">
              <div className="flex-1 flex justify-between text-xs text-zinc-500">
                {["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"].map((time) => (
                  <span key={time}>{time}</span>
                ))}
              </div>
            </div>
            
            {/* Employee rows */}
            <div className="space-y-3">
              {getShiftsForDay(selectedDate.getDate()).map((shift) => (
                <div 
                  key={shift.id}
                  className="flex items-center gap-3 cursor-pointer hover:bg-zinc-800/50 p-2 rounded-lg transition-colors"
                  onClick={() => handleEmployeeClick(shift)}
                >
                  {/* Avatar */}
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white flex-shrink-0"
                    style={{ backgroundColor: shift.color }}
                  >
                    {getInitials(shift.employeeName)}
                  </div>
                  
                  {/* Name */}
                  <div className="w-16 flex-shrink-0">
                    <p className="text-sm font-medium truncate">{shift.employeeName.split(" ")[0]}</p>
                  </div>
                  
                  {/* Gantt bar */}
                  <div className="flex-1 h-8 bg-zinc-800/50 rounded relative">
                    <div
                      className={`absolute h-full rounded ${
                        shift.shiftType === "full" ? "bg-blue-500" : shift.shiftType === "half" ? "bg-amber-500" : shift.shiftType === "hourly" ? "bg-purple-500" : "bg-red-500"
                      }`}
                      style={{
                        left: `${timeToPixels(shift.startTime, 100)}%`,
                        width: `${timeToPixels(shift.endTime, 100) - timeToPixels(shift.startTime, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            {getShiftsForDay(selectedDate.getDate()).length === 0 && (
              <div className="text-center py-12">
                <p className="text-zinc-500 mb-4">No shifts scheduled for this day</p>
                <button
                  onClick={() => {
                    setShowGanttPanel(false)
                    setShowAddShiftPanel(true)
                  }}
                  className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors"
                >
                  Add shift
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Employee Profile Side Panel */}
      {showProfilePanel && selectedEmployee && selectedDate && (
        <div className="fixed top-0 right-0 h-full w-96 bg-[#1a1a1a] border-l border-zinc-800 shadow-2xl overflow-y-auto" style={{ zIndex: 9999 }}>
          <div className="flex items-center justify-between p-4 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <button onClick={handleBackToGantt} className="p-1 hover:bg-zinc-800 rounded-md">
                <ArrowLeft className="h-5 w-5 text-zinc-400" />
              </button>
              <h2 className="text-lg font-semibold">{isEditingShift ? "Edit Schedule" : "Employee Details"}</h2>
            </div>
            {!isEditingShift && (
              <button 
                onClick={() => setIsEditingShift(true)}
                className="p-1.5 hover:bg-zinc-800 rounded-md text-[#00d4c8]"
              >
                <Pencil className="h-4 w-4" />
              </button>
            )}
          </div>
          
          <div className="p-6">
            {/* Avatar */}
            <div className="flex flex-col items-center mb-6">
              <div 
                className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white mb-3 transition-colors ${isEditingShift ? "ring-2 ring-red-500 ring-offset-2 ring-offset-[#1a1a1a]" : ""}`}
                style={{ backgroundColor: isEditingShift ? "#ef4444" : selectedEmployee.color }}
              >
                {getInitials(selectedEmployee.employeeName)}
              </div>
              <h3 className="text-lg font-semibold">{selectedEmployee.employeeName}</h3>
              <p className="text-sm text-zinc-400">{selectedEmployee.department}</p>
            </div>
            
            {isEditingShift ? (
              /* Edit Form */
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Scheduled date</label>
                  <Input 
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8] [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Shift type</label>
                  <Select value={editShiftType} onValueChange={(v: "full" | "half" | "hourly" | "leave") => setEditShiftType(v)}>
                    <SelectTrigger className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-zinc-700">
                      <SelectItem value="full">Full Day</SelectItem>
                      <SelectItem value="half">Half Day</SelectItem>
                      <SelectItem value="hourly">Hourly Work</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Start time</label>
                    <Input 
                      type="time"
                      value={editStartTime}
                      onChange={(e) => setEditStartTime(e.target.value)}
                      className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8] [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">End time</label>
                    <Input 
                      type="time"
                      value={editEndTime}
                      onChange={(e) => setEditEndTime(e.target.value)}
                      className="bg-zinc-900 border-zinc-700 focus:border-[#00d4c8] [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                    />
                  </div>
                </div>
                
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleUpdateShift}
                    className="flex-1 px-4 py-2.5 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors"
                  >
                    Save changes
                  </button>
                  <button
                    onClick={() => {
                      setIsEditingShift(false)
                      // Reset form values
                      setEditStartTime(selectedEmployee.startTime)
                      setEditEndTime(selectedEmployee.endTime)
                      setEditShiftType(selectedEmployee.shiftType)
                      setEditDate(selectedEmployee.date)
                    }}
                    className="px-4 py-2.5 text-sm font-semibold text-zinc-400 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
                
                <div className="pt-4 border-t border-zinc-800 space-y-3">
                  <button
                    onClick={() => {
                      setEditShiftType("leave")
                      // Auto-save as leave
                      if (selectedEmployee) {
                        setShifts(prev => prev.map(shift => 
                          shift.id === selectedEmployee.id 
                            ? { ...shift, shiftType: "leave" as const }
                            : shift
                        ))
                        setSelectedEmployee(prev => prev ? { ...prev, shiftType: "leave" as const } : null)
                        setIsEditingShift(false)
                      }
                    }}
                    className="w-full px-4 py-2.5 text-sm font-semibold text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors"
                  >
                    Mark as Leave
                  </button>
                  {/* Only show delete button for non-employee users */}
                  {!isEmployee && (
                    <button
                      onClick={handleDeleteShift}
                      className="w-full px-4 py-2.5 text-sm font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg transition-colors"
                    >
                      Delete shift
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* View Details */
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-zinc-800">
                  <span className="text-sm text-zinc-400">Scheduled date</span>
                  <span className="text-sm font-medium">
                    {selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>
                
                <div className="flex justify-between py-3 border-b border-zinc-800">
                  <span className="text-sm text-zinc-400">Day of the week</span>
                  <span className="text-sm font-medium">{getDayOfWeek(selectedDate)}</span>
                </div>
                
                <div className="flex justify-between py-3 border-b border-zinc-800">
                  <span className="text-sm text-zinc-400">Scheduled time</span>
                  <span className="text-sm font-medium">{selectedEmployee.startTime} – {selectedEmployee.endTime}</span>
                </div>
                
                <div className="flex justify-between py-3 border-b border-zinc-800">
                  <span className="text-sm text-zinc-400">Shift type</span>
                  <span className={`px-2.5 py-1 rounded text-xs font-semibold ${
                    selectedEmployee.shiftType === "full" 
                      ? "bg-blue-500/20 text-blue-400" 
                      : selectedEmployee.shiftType === "half"
                      ? "bg-amber-500/20 text-amber-400"
                      : selectedEmployee.shiftType === "hourly"
                      ? "bg-purple-500/20 text-purple-400"
                      : "bg-red-500/20 text-red-400"
                  }`}>
                    {selectedEmployee.shiftType === "full" ? "Full Day" : selectedEmployee.shiftType === "half" ? "Half Day" : selectedEmployee.shiftType === "hourly" ? "Hourly Work" : "Leave"}
                  </span>
                </div>
                
                <div className="pt-4">
                  <button
                    onClick={() => setIsEditingShift(true)}
                    className="w-full px-4 py-2.5 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors"
                  >
                    Edit schedule
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
        </>,
        document.body
      )}
    </>
  )
}

// Leave Content
function LeaveContent({ onNewRequest }: { onNewRequest: () => void }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Leave</h1>
          <p className="text-sm text-zinc-400 mt-1">Submit leave, track decisions, approve your team.</p>
        </div>
        <button 
          onClick={onNewRequest}
          className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors"
        >
          New request
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-zinc-800/50 rounded-lg p-1">
          <button className="px-3 py-1.5 text-sm bg-zinc-700 text-white rounded-md">Mine</button>
          <button className="px-3 py-1.5 text-sm text-zinc-400 hover:text-white rounded-md">Team</button>
          <button className="px-3 py-1.5 text-sm text-zinc-400 hover:text-white rounded-md">All</button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-zinc-500">Status</span>
          <Select defaultValue="any">
            <SelectTrigger className="w-32 bg-zinc-900 border-zinc-800 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800">
              <SelectItem value="any">Any status</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Employee</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Type</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Dates</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Days</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Status</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Decided by</th>
            </tr>
          </thead>
          <tbody>
            {leaveRequests.map((req, i) => (
              <tr key={i} className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-colors">
                <td className="py-3 px-4 text-sm font-medium text-[#00d4c8]">{req.employee}</td>
                <td className="py-3 px-4 text-sm text-zinc-300">{req.type}</td>
                <td className="py-3 px-4 text-sm text-zinc-400">{req.dates}</td>
                <td className="py-3 px-4 text-sm text-zinc-300">{req.days}</td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs bg-green-500/10 text-green-400 border border-green-500/20">
                    {req.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-zinc-400">{req.decidedBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// New Leave Request Form
function NewLeaveRequestForm({ onBack }: { onBack: () => void }) {
  return (
    <div className="max-w-xl">
      <button onClick={onBack} className="text-sm text-zinc-400 hover:text-white mb-4 flex items-center gap-1">
        <ChevronLeft className="h-4 w-4" /> Back to leave
      </button>
      
      <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">New leave request</h1>
      <p className="text-sm text-zinc-400 mt-1 mb-6">Submit a leave request for approval.</p>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6 space-y-4">
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Employee</label>
          <Select defaultValue="acme">
            <SelectTrigger className="bg-zinc-900 border-zinc-800">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800">
              {employees.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Leave type</label>
          <Select>
            <SelectTrigger className="bg-zinc-900 border-zinc-800">
              <SelectValue placeholder="Select a type..." />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800">
              <SelectItem value="annual">Annual leave</SelectItem>
              <SelectItem value="sick">Sick leave</SelectItem>
              <SelectItem value="personal">Personal leave</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-zinc-400 block mb-1.5">Start date</label>
            <Input type="date" defaultValue="2026-05-04" className="bg-zinc-900 border-zinc-800" />
          </div>
          <div>
            <label className="text-sm text-zinc-400 block mb-1.5">End date</label>
            <Input type="date" defaultValue="2026-05-04" className="bg-zinc-900 border-zinc-800" />
          </div>
        </div>
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Reason</label>
          <Input placeholder="Optional" className="bg-zinc-900 border-zinc-800" />
        </div>
        <div className="border-t border-zinc-800 pt-4 flex justify-center">
          <button className="px-6 py-2.5 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
            Submit request
          </button>
        </div>
      </div>
    </div>
  )
}

// Time Content
function TimeContent({ onNewEntry }: { onNewEntry: () => void }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Time</h1>
          <p className="text-sm text-zinc-400 mt-1">Log daily time and get manager or HR approval.</p>
        </div>
        <button 
          onClick={onNewEntry}
          className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors"
        >
          New entry
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-zinc-800/50 rounded-lg p-1">
          <button className="px-3 py-1.5 text-sm bg-zinc-700 text-white rounded-md">Mine</button>
          <button className="px-3 py-1.5 text-sm text-zinc-400 hover:text-white rounded-md">Team</button>
          <button className="px-3 py-1.5 text-sm text-zinc-400 hover:text-white rounded-md">All</button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-zinc-500">Status</span>
          <Select defaultValue="any">
            <SelectTrigger className="w-32 bg-zinc-900 border-zinc-800 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800">
              <SelectItem value="any">Any status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="submitted">Submitted</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Employee</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Date</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Time</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4} className="py-12 text-center text-sm text-zinc-500">
                No time entries to show.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

// New Time Entry Form
function NewTimeEntryForm({ onBack }: { onBack: () => void }) {
  return (
    <div className="max-w-xl">
      <button onClick={onBack} className="text-sm text-zinc-400 hover:text-white mb-4 flex items-center gap-1">
        <ChevronLeft className="h-4 w-4" /> Back to time
      </button>
      
      <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">New time entry</h1>
      <p className="text-sm text-zinc-400 mt-1 mb-6">Save a draft, then submit it for approval.</p>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6 space-y-4">
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Employee</label>
          <Select>
            <SelectTrigger className="bg-zinc-900 border-zinc-800">
              <SelectValue placeholder="Select an employee..." />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800">
              {employees.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Work date</label>
          <Input type="date" defaultValue="2026-05-04" className="bg-zinc-900 border-zinc-800" />
        </div>
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Job (optional)</label>
          <Select>
            <SelectTrigger className="bg-zinc-900 border-zinc-800">
              <SelectValue placeholder="—" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800">
              <SelectItem value="none">—</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Minutes worked</label>
          <Input type="number" defaultValue="480" className="bg-zinc-900 border-zinc-800" />
        </div>
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Notes (optional)</label>
          <Textarea className="bg-zinc-900 border-zinc-800" />
        </div>
        <div className="border-t border-zinc-800 pt-4 flex justify-center">
          <button className="px-6 py-2.5 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
            Save draft
          </button>
        </div>
      </div>
    </div>
  )
}

// Payroll Content
function PayrollContent({ onNewPayPeriod }: { onNewPayPeriod: () => void }) {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Payroll</h1>
          <p className="text-sm text-zinc-400 mt-1">Pay periods, draft runs, and posted payroll (MVP calculator — no statutory deductions).</p>
        </div>
        <button 
          onClick={onNewPayPeriod}
          className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors"
        >
          New pay period
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-xs uppercase tracking-wider font-medium text-zinc-500 mb-3">NEW PAYROLL RUN</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Pay period</label>
              <Select defaultValue="apr">
                <SelectTrigger className="bg-zinc-900 border-zinc-800 w-96">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="apr">Apr 01, 2026 – Apr 15, 2026 (pay Apr 18, 2026)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Notes (optional)</label>
              <Input className="bg-zinc-900 border-zinc-800 w-96" />
            </div>
            <button className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
              Create run
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-wider font-medium text-zinc-500 mb-3">RECENT RUNS</h3>
          <p className="text-sm text-zinc-400">
            Apr 01, 2026 – Apr 15, 2026 · <span className="text-zinc-500">draft</span> · Pay Apr 18, 2026
          </p>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-wider font-medium text-zinc-500 mb-3">PAY PERIODS</h3>
          <p className="text-sm text-[#00d4c8]">
            Apr 01, 2026 – Apr 15, 2026 · Pay Apr 18, 2026 · draft run
          </p>
        </div>
      </div>
    </div>
  )
}

// New Pay Period Form
function NewPayPeriodForm({ onBack }: { onBack: () => void }) {
  return (
    <div className="max-w-xl">
      <button onClick={onBack} className="text-sm text-zinc-400 hover:text-white mb-4 flex items-center gap-1">
        <ChevronLeft className="h-4 w-4" /> Back to payroll
      </button>
      
      <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">New pay period</h1>
      <p className="text-sm text-zinc-400 mt-1 mb-6">Define the earnings window and pay date for a payroll run.</p>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6 space-y-4">
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Period start</label>
          <Input type="date" defaultValue="2026-05-04" className="bg-zinc-900 border-zinc-800" />
        </div>
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Period end</label>
          <Input type="date" defaultValue="2026-05-04" className="bg-zinc-900 border-zinc-800" />
        </div>
        <div>
          <label className="text-sm text-zinc-400 block mb-1.5">Pay date</label>
          <Input type="date" defaultValue="2026-05-04" className="bg-zinc-900 border-zinc-800" />
        </div>
        <div className="border-t border-zinc-800 pt-4 flex justify-center">
          <button className="px-6 py-2.5 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
            Create period
          </button>
        </div>
      </div>
    </div>
  )
}

// Lifecycle Content
function LifecycleContent({ onShowTemplates }: { onShowTemplates: () => void }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Lifecycle</h1>
          <p className="text-sm text-zinc-400 mt-1">Onboarding and offboarding cases for employees.</p>
        </div>
        <button 
          onClick={onShowTemplates}
          className="px-4 py-2 text-sm font-medium text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
        >
          Templates
        </button>
      </div>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Employee</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">ID</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Type</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Status</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Opened</th>
            </tr>
          </thead>
          <tbody>
            {lifecycleCases.map((c, i) => (
              <tr key={i} className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-colors">
                <td className="py-3 px-4 text-sm font-medium text-[#00d4c8]">{c.employee}</td>
                <td className="py-3 px-4">
                  <span className="font-mono text-xs bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">{c.id}</span>
                </td>
                <td className="py-3 px-4 text-sm text-zinc-300">{c.type}</td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs bg-[#00d4c8]/10 text-[#00d4c8] border border-[#00d4c8]/20">
                    {c.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-zinc-400">{c.opened}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// Lifecycle Templates Content
function LifecycleTemplatesContent({ onBack }: { onBack: () => void }) {
  return (
    <div className="max-w-4xl">
      <button onClick={onBack} className="text-sm text-zinc-400 hover:text-white mb-4 flex items-center gap-1">
        <ChevronLeft className="h-4 w-4" /> Back to lifecycle cases
      </button>
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Lifecycle templates</h1>
          <p className="text-sm text-zinc-400 mt-1">Checklists used when opening onboarding or offboarding cases.</p>
        </div>
        <button className="px-4 py-2 text-sm font-medium text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors">
          Cases
        </button>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div>
          <h3 className="font-semibold mb-4">New template</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Kind</label>
              <Select defaultValue="onboarding">
                <SelectTrigger className="bg-zinc-900 border-zinc-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="onboarding">Onboarding</SelectItem>
                  <SelectItem value="offboarding">Offboarding</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Name</label>
              <Input className="bg-zinc-900 border-zinc-800" />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="default-kind" defaultChecked className="border-zinc-700" />
              <label htmlFor="default-kind" className="text-sm text-zinc-400">Set as default for this kind</label>
            </div>
            <button className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
              Add template
            </button>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Add task to template</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Template</label>
              <Select defaultValue="standard">
                <SelectTrigger className="bg-zinc-900 border-zinc-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="standard">onboarding: Standard onboarding</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Task title</label>
              <Input className="bg-zinc-900 border-zinc-800" />
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Description (optional)</label>
              <Textarea className="bg-zinc-900 border-zinc-800" />
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Order</label>
              <Input type="number" defaultValue="0" className="bg-zinc-900 border-zinc-800 w-20" />
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1.5">Assignee role</label>
              <Select defaultValue="employee">
                <SelectTrigger className="bg-zinc-900 border-zinc-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="employee">Employee</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="hr">HR</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <button className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors">
              Add task
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-xs uppercase tracking-wider font-medium text-zinc-500 mb-3">TASKS BY TEMPLATE</h3>
        <p className="font-semibold mb-2">onboarding — Standard onboarding (default)</p>
        <ol className="list-decimal list-inside text-sm text-zinc-400 space-y-1 pl-2">
          <li>Sign handbook (employee)</li>
          <li>IT provisioning (hr)</li>
          <li>Meet your manager (manager)</li>
        </ol>
      </div>
    </div>
  )
}

// Leave Types Content
function LeaveTypesContent() {
  const [types] = useState([
    { name: "Annual leave", paid: true, accrual: "Yes" },
    { name: "Sick leave", paid: true, accrual: "No" },
    { name: "Personal leave", paid: false, accrual: "No" },
  ])

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Leave types</h1>
        <p className="text-sm text-zinc-400 mt-1">Configure the types of leave available in your organization.</p>
      </div>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Name</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Paid</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Accrual</th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {types.map((t, i) => (
              <tr key={i} className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-colors">
                <td className="py-3 px-4 text-sm font-medium text-white">{t.name}</td>
                <td className="py-3 px-4 text-sm text-zinc-400">{t.paid ? "Yes" : "No"}</td>
                <td className="py-3 px-4 text-sm text-zinc-400">{t.accrual}</td>
                <td className="py-3 px-4">
                  <button className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-700 rounded transition-colors">
                    <Pencil className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// Certification Types Content
function CertificationTypesContent() {
  const [types] = useState([
    { name: "First Aid", validityMonths: 24 },
    { name: "Safety Training", validityMonths: 12 },
  ])

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">Certification types</h1>
        <p className="text-sm text-zinc-400 mt-1">Track certifications and their validity periods.</p>
      </div>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Name</th>
              <th className="py-3 px-4 text-left text-xs uppercase tracking-wider font-medium text-zinc-500">Validity (months)</th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {types.map((t, i) => (
              <tr key={i} className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-colors">
                <td className="py-3 px-4 text-sm font-medium text-white">{t.name}</td>
                <td className="py-3 px-4 text-sm text-zinc-400">{t.validityMonths}</td>
                <td className="py-3 px-4">
                  <button className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-700 rounded transition-colors">
                    <Pencil className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// My Profile Content
function MyProfileContent() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold font-[var(--font-heading)] tracking-tight">My profile</h1>
      <p className="text-sm text-zinc-400 mt-1 mb-6">Your personal information and settings.</p>

      <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-[#00d4c8] flex items-center justify-center text-2xl font-semibold text-black">
            N
          </div>
          <div>
            <p className="font-semibold text-lg">Acme Owner</p>
            <p className="text-sm text-zinc-400">owner@acme.test</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between py-3 border-b border-zinc-800">
            <span className="text-sm text-zinc-400">Employee ID</span>
            <span className="text-sm font-mono bg-zinc-800 px-2 py-0.5 rounded">1</span>
          </div>
          <div className="flex justify-between py-3 border-b border-zinc-800">
            <span className="text-sm text-zinc-400">Title</span>
            <span className="text-sm">General Manager</span>
          </div>
          <div className="flex justify-between py-3 border-b border-zinc-800">
            <span className="text-sm text-zinc-400">Department</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-zinc-800 text-zinc-300">Operations</span>
          </div>
          <div className="flex justify-between py-3 border-b border-zinc-800">
            <span className="text-sm text-zinc-400">Employment type</span>
            <span className="text-sm">Full-time</span>
          </div>
          <div className="flex justify-between py-3">
            <span className="text-sm text-zinc-400">Status</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs bg-green-500/10 text-green-400 border border-green-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Active
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
