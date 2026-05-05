"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  LayoutDashboard,
  Briefcase,
  Users,
  MapPin,
  FileText,
  DollarSign,
  Settings,
  Zap,
  Calendar,
  FileCheck,
  XCircle,
  Archive,
  ChevronRight,
  ClipboardList,
} from "lucide-react"
import { useJsonData } from "@/lib/useJsonData"

// Navigation structure matching the screenshots
const navSections = [
  {
    title: "OVERVIEW",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "jobs", label: "Jobs", icon: Briefcase },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      { id: "clients", label: "Clients", icon: Users },
      { id: "sites", label: "Sites", icon: MapPin },
      { id: "job-types", label: "Job types", icon: FileText },
    ],
  },
  {
    title: "SETTINGS",
    items: [
      { id: "labour-rates", label: "Labour rates", icon: DollarSign },
      { id: "job-defaults", label: "Job defaults", icon: Settings },
    ],
  },
]

export function JobsModule({
  tenant = "Acme Corp",
  userEmail = "owner@acme.test",
  onBackToModules,
  onLogout,
}: JobsModuleProps) {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [showNewJob, setShowNewJob] = useState(false)
  const [showNewClient, setShowNewClient] = useState(false)
  const [showNewSite, setShowNewSite] = useState(false)
  const [showNewJobType, setShowNewJobType] = useState(false)
  const [showNewRate, setShowNewRate] = useState(false)

  // Load data from JSON files
  const [jobs, setJobs] = useJsonData<any>("jobs.json")
  const [clients, setClients] = useJsonData<any>("clients.json")
  const [sites, setSites] = useJsonData<any>("sites.json")
  const [jobTypes, setJobTypes] = useJsonData<any>("jobTypes.json")
  const [rates, setRates] = useJsonData<any>("rates.json")

  const renderContent = () => {
    if (showNewJob) return <NewJobForm onBack={() => setShowNewJob(false)} />
    if (showNewClient) return <NewClientForm onBack={() => setShowNewClient(false)} />
    if (showNewSite) return <NewSiteForm onBack={() => setShowNewSite(false)} />
    if (showNewJobType) return <NewJobTypeForm onBack={() => setShowNewJobType(false)} />
    if (showNewRate) return <NewRateBandForm onBack={() => setShowNewRate(false)} />

    switch (activeSection) {
      case "dashboard":
        return <DashboardContent onNavigate={setActiveSection} />
      case "jobs":
        return <JobsContent onNewJob={() => setShowNewJob(true)} />
      case "clients":
        return <ClientsContent onNewClient={() => setShowNewClient(true)} />
      case "sites":
        return <SitesContent onNewSite={() => setShowNewSite(true)} />
      case "job-types":
        return <JobTypesContent onNewJobType={() => setShowNewJobType(true)} />
      case "labour-rates":
        return <LabourRatesContent onNewRate={() => setShowNewRate(true)} />
      case "job-defaults":
        return <JobDefaultsContent />
      default:
        return <DashboardContent onNavigate={setActiveSection} />
    }
  }

  return (
    <div className="flex h-screen bg-[#0c0c0c] text-white">
      {/* Sidebar */}
      <aside className="w-48 border-r border-zinc-800 bg-[#111111] flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-zinc-800">
          <p className="text-[10px] uppercase tracking-wider text-zinc-500">Tenant</p>
          <p className="text-sm font-semibold text-white">{tenant}</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <p className="px-2 py-2 text-[10px] uppercase tracking-widest font-semibold text-[#00d4c8]">
            JOB MANAGEMENT
          </p>

          {navSections.map((section) => (
            <div key={section.title} className="mb-4">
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
                      setShowNewJob(false)
                      setShowNewClient(false)
                      setShowNewSite(false)
                      setShowNewJobType(false)
                      setShowNewRate(false)
                    }}
                    className={`w-full flex items-center gap-2.5 px-2 py-2 text-sm rounded-r-md transition-all duration-150 ${
                      isActive
                        ? "bg-zinc-800/60 text-white border-l-2 border-[#00d4c8] -ml-0.5 pl-[calc(0.5rem+2px)]"
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? "text-[#00d4c8]" : "text-zinc-500"}`} />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Bottom avatar */}
        <div className="p-3 border-t border-zinc-800">
          <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-sm font-semibold">
            N
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-12 border-b border-zinc-800 flex items-center justify-between px-4 bg-[#0c0c0c] flex-shrink-0">
      {/* Bottom Section */}
      <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
        {/* Jobs by status */}
        <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6">
          <h3 className="text-sm font-semibold text-white mb-1">Jobs by status</h3>
          <p className="text-xs text-zinc-500 mb-4">Share of open jobs across workflow states</p>
          <div className="space-y-3">
            <StatusBar label="Draft" value={0} percentage={0} />
            <StatusBar label="Scheduled" value={0} percentage={0} />
            <StatusBar label="In progress" value={1} percentage={100} highlight />
            <StatusBar label="Completed" value={0} percentage={0} />
            <StatusBar label="Cancelled" value={0} percentage={0} />
            <StatusBar label="Invoiced" value={0} percentage={0} />
          </div>
        </div>

        {/* Shortcuts */}
        <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6">
          <h3 className="text-sm font-semibold text-white mb-1">Shortcuts</h3>
          <p className="text-xs text-zinc-500 mb-4">Operations and setup</p>
          <div className="grid grid-cols-2 gap-3">
            {shortcuts.map((shortcut) => {
              const Icon = shortcut.icon
              return (
                <button
                  key={shortcut.label}
                  onClick={() => onNavigate(shortcut.section)}
                  className="flex items-center gap-3 p-3 border border-zinc-800 rounded-lg hover:bg-zinc-800/50 transition-colors text-left group"
                >
                  <div className="p-2 rounded-lg bg-zinc-800">
                    <Icon className="h-4 w-4 text-zinc-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{shortcut.label}</p>
                    <p className="text-xs text-zinc-500 truncate">{shortcut.desc}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-400" />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ icon: Icon, label, value, subtext }: { icon: React.ComponentType<{ className?: string }>; label: string; value: number; subtext?: string }) {
  return (
    <div className="border border-zinc-800 rounded-xl p-4 bg-[#0c0c0c]">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-zinc-800">
          <Icon className="h-4 w-4 text-zinc-400" />
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-zinc-500">{label}</p>
          <p className="text-2xl font-semibold text-white">{value}</p>
          {subtext && <p className="text-xs text-zinc-500 mt-0.5">{subtext}</p>}
        </div>
      </div>
    </div>
  )
}

function StatusBar({ label, value, percentage, highlight }: { label: string; value: number; percentage: number; highlight?: boolean }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-white">{label}</span>
        <span className="text-sm text-zinc-400">{value} · {percentage}%</span>
      </div>
      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full ${highlight ? "bg-[#00d4c8]" : "bg-zinc-600"}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

// Jobs Content
function JobsContent({ onNewJob }: { onNewJob: () => void }) {
  const [status, setStatus] = useState("all")
  const [search, setSearch] = useState("")
  const [includeArchived, setIncludeArchived] = useState(false)
  const [jobs] = useJsonData<any>("jobs.json")

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">Jobs</h1>
          <p className="text-sm text-zinc-500">Work orders, crew assignments, and job-linked time.</p>
        </div>
        <Button 
          onClick={onNewJob}
          className="text-black bg-white hover:bg-zinc-200"
        >
          New job
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div>
          <p className="text-xs text-zinc-500 mb-1">Status</p>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-24 bg-zinc-900 border-zinc-800 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <p className="text-xs text-zinc-500 mb-1">Search</p>
          <Input
            placeholder="Title, number, client"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-48 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600"
          />
        </div>
        <div className="flex items-center gap-2 mt-5">
          <Checkbox 
            id="archived" 
            checked={includeArchived} 
            onCheckedChange={(checked) => setIncludeArchived(checked as boolean)}
          />
          <label htmlFor="archived" className="text-sm text-zinc-400">Include archived</label>
        </div>
        <Button variant="secondary" className="mt-5 bg-zinc-800 text-white hover:bg-zinc-700">
          Apply
        </Button>
        <button className="mt-5 text-sm text-zinc-400 hover:text-white">Clear filters</button>
      </div>

      {/* Table */}
      <div className="border-t border-zinc-800 pt-6 flex-1 flex flex-col min-h-0">
        <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 hover:bg-transparent">
                <TableHead className="text-zinc-400 font-medium">Number</TableHead>
                <TableHead className="text-zinc-400 font-medium">Title</TableHead>
                <TableHead className="text-zinc-400 font-medium">Status</TableHead>
                <TableHead className="text-zinc-400 font-medium">Client</TableHead>
                <TableHead className="text-zinc-400 font-medium">Site</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job.number} className="border-zinc-800 hover:bg-zinc-800/50 cursor-pointer">
                  <TableCell className="text-[#00d4c8] font-mono">{job.number}</TableCell>
                  <TableCell className="text-white">{job.title}</TableCell>
                  <TableCell className="text-white">{job.status}</TableCell>
                  <TableCell className="text-white">{job.client}</TableCell>
                  <TableCell className="text-white">{job.site}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

// Clients Content
function NewJobForm({ onBack }: { onBack: () => void }) {
  const [clients] = useJsonData<any>("clients.json");
  const [sites] = useJsonData<any>("sites.json");
  const [clientName, setClientName] = useState("");
  const [siteName, setSiteName] = useState("");
  // ...other state for form fields as needed

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        {/* ...existing code... */}
      </div>

      {/* Form */}
      <div className="border-t border-zinc-800 pt-6">
        <div className="max-w-xl space-y-5">
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Title</label>
            <Input className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Description</label>
            <Input className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Client</label>
            <Select value={clientName} onValueChange={setClientName}>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                <SelectValue placeholder="Select client" />
              </SelectTrigger>
              <SelectContent>
                {clients && clients.length > 0 ? (
                  clients.map((client: any, idx: number) => (
                    <SelectItem key={idx} value={client.name}>{client.name}</SelectItem>
                  ))
                ) : (
                  <SelectItem value="" disabled>No clients</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Site</label>
            <Select value={siteName} onValueChange={setSiteName}>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                <SelectValue placeholder="Select site" />
              </SelectTrigger>
              <SelectContent>
                {sites && sites.length > 0 ? (
                  sites.map((site: any, idx: number) => (
                    <SelectItem key={idx} value={site.name}>{site.name}</SelectItem>
                  ))
                ) : (
                  <SelectItem value="" disabled>No sites</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>
          {/* ...existing code for job type, priority, status, scheduled start/end, and create button... */}
        </div>
      </div>
    </div>
  );
}

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditName("");
    setEditAddress("");
    setEditCity("");
    setEditRegion("");
    setEditError("");
  };

  const handleEditSave = async () => {
    setSaving(true);
    setEditError("");
    try {
      const updated = [...sites];
      updated[editingIndex!] = {
        ...updated[editingIndex!],
        name: editName,
        address: editAddress,
        city: editCity,
        region: editRegion
      };
      // Save to backend
      const res = await fetch("/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file: "sites.json", record: updated })
      });
      if (!res.ok) throw new Error("Failed to save");
      setSites(updated);
      cancelEdit();
    } catch (e) {
      setEditError("Could not save changes.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">Sites</h1>
          <p className="text-sm text-zinc-500">Premises and work locations used on jobs.</p>
        </div>
        <Button 
          onClick={onNewSite}
          className="text-black bg-white hover:bg-zinc-200"
        >
          New site
        </Button>
      </div>

      {/* Table */}
      <div className="border-t border-zinc-800 pt-6 flex-1 flex flex-col min-h-0">
        <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 hover:bg-transparent">
                <TableHead className="text-zinc-400 font-medium">Name</TableHead>
                <TableHead className="text-zinc-400 font-medium">Address</TableHead>
                <TableHead className="text-zinc-400 font-medium">City</TableHead>
                <TableHead className="text-zinc-400 font-medium">Region</TableHead>
                <TableHead className="text-zinc-400 font-medium">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sites.map((site, idx) => (
                editingIndex === idx ? (
                  <TableRow key={site.name} className="border-zinc-800 bg-zinc-900">
                    <TableCell>
                      <Input value={editName} onChange={e => setEditName(e.target.value)} className="bg-zinc-800 text-white" />
                    </TableCell>
                    <TableCell>
                      <Input value={editAddress} onChange={e => setEditAddress(e.target.value)} className="bg-zinc-800 text-white" />
                    </TableCell>
                    <TableCell>
                      <Input value={editCity} onChange={e => setEditCity(e.target.value)} className="bg-zinc-800 text-white" />
                    </TableCell>
                    <TableCell>
                      <Input value={editRegion} onChange={e => setEditRegion(e.target.value)} className="bg-zinc-800 text-white" />
                    </TableCell>
                    <TableCell>
                      <Button size="sm" className="mr-2 bg-white text-black" onClick={handleEditSave} disabled={saving || !editName}>
                        {saving ? "Saving..." : "Save"}
                      </Button>
                      <Button size="sm" variant="outline" className="text-white border-zinc-700" onClick={cancelEdit}>
                        Cancel
                      </Button>
                      {editError && <div className="text-red-500 text-xs mt-1">{editError}</div>}
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow key={site.name} className="border-zinc-800 hover:bg-zinc-800/50 cursor-pointer">
                    <TableCell className="text-white">{site.name}</TableCell>
                    <TableCell className="text-zinc-400">{site.address || "—"}</TableCell>
                    <TableCell className="text-zinc-400">{site.city || "—"}</TableCell>
                    <TableCell className="text-zinc-400">{site.region || "—"}</TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline" className="text-white border-zinc-700" onClick={() => startEdit(idx)}>
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

// Job Types Content
function JobTypesContent({ onNewJobType }: { onNewJobType: () => void }) {
  const [jobTypes, setJobTypes] = useJsonData<any>("jobTypes.json");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editCode, setEditCode] = useState("");
  const [editName, setEditName] = useState("");
  const [editError, setEditError] = useState("");
  const [saving, setSaving] = useState(false);

  const startEdit = (idx: number) => {
    setEditingIndex(idx);
    setEditCode(jobTypes[idx].code);
    setEditName(jobTypes[idx].name);
    setEditError("");
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditCode("");
    setEditName("");
    setEditError("");
  };

  const handleEditSave = async () => {
    setSaving(true);
    setEditError("");
    try {
      const updated = [...jobTypes];
      updated[editingIndex!] = { ...updated[editingIndex!], code: editCode, name: editName };
      // Save to backend
      const res = await fetch("/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file: "jobTypes.json", record: updated })
      });
      if (!res.ok) throw new Error("Failed to save");
      setJobTypes(updated);
      cancelEdit();
    } catch (e) {
      setEditError("Could not save changes.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">Job types</h1>
          <p className="text-sm text-zinc-500">Classify work (e.g. labour hire vs inspection) and optional required certifications.</p>
        </div>
        <Button 
          onClick={onNewJobType}
          className="text-black bg-white hover:bg-zinc-200"
        >
          New job type
        </Button>
      </div>

      {/* Table */}
      <div className="border-t border-zinc-800 pt-6 flex-1 flex flex-col min-h-0">
        <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 hover:bg-transparent">
                <TableHead className="text-zinc-400 font-medium">Code</TableHead>
                <TableHead className="text-zinc-400 font-medium">Name</TableHead>
                <TableHead className="text-zinc-400 font-medium">Required certs</TableHead>
                <TableHead className="text-zinc-400 font-medium">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobTypes.map((type, idx) => (
                editingIndex === idx ? (
                  <TableRow key={type.code} className="border-zinc-800 bg-zinc-900">
                    <TableCell>
                      <Input value={editCode} onChange={e => setEditCode(e.target.value)} className="bg-zinc-800 text-white" />
                    </TableCell>
                    <TableCell>
                      <Input value={editName} onChange={e => setEditName(e.target.value)} className="bg-zinc-800 text-white" />
                    </TableCell>
                    <TableCell className="text-zinc-400">—</TableCell>
                    <TableCell>
                      <Button size="sm" className="mr-2 bg-white text-black" onClick={handleEditSave} disabled={saving || !editCode || !editName}>
                        {saving ? "Saving..." : "Save"}
                      </Button>
                      <Button size="sm" variant="outline" className="text-white border-zinc-700" onClick={cancelEdit}>
                        Cancel
                      </Button>
                      {editError && <div className="text-red-500 text-xs mt-1">{editError}</div>}
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow key={type.code} className="border-zinc-800 hover:bg-zinc-800/50 cursor-pointer">
                    <TableCell className="text-[#00d4c8] font-mono">{type.code}</TableCell>
                    <TableCell className="text-white">{type.name}</TableCell>
                    <TableCell className="text-zinc-400">{type.requiredCerts || "—"}</TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline" className="text-white border-zinc-700" onClick={() => startEdit(idx)}>
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

// Labour Rates Content
function LabourRatesContent({ onNewRate }: { onNewRate: () => void }) {
  const [rates] = useJsonData<any>("rates.json")
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">Employee labour rates</h1>
          <p className="text-sm text-zinc-500">Cost and bill rates per hour for job costing (non-overlapping effective ranges).</p>
        </div>
        <Button 
          onClick={onNewRate}
          className="text-black bg-white hover:bg-zinc-200"
        >
          New rate band
        </Button>
      </div>

      {/* Table */}
      <div className="border-t border-zinc-800 pt-6 flex-1 flex flex-col min-h-0">
        <div className="border border-zinc-800 rounded-xl bg-[#161616] overflow-hidden flex-1">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 hover:bg-transparent">
                <TableHead className="text-zinc-400 font-medium">Employee</TableHead>
                <TableHead className="text-zinc-400 font-medium">Cost/hr</TableHead>
                <TableHead className="text-zinc-400 font-medium">Bill/hr</TableHead>
                <TableHead className="text-zinc-400 font-medium">Effective</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rates.length === 0 ? (
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableCell colSpan={4} className="text-zinc-500 py-8">
                    No rate cards yet.
                  </TableCell>
                </TableRow>
              ) : (
                rates.map((rate, i) => (
                  <TableRow key={i} className="border-zinc-800 hover:bg-zinc-800/50 cursor-pointer">
                    <TableCell className="text-[#00d4c8]">{rate.employee}</TableCell>
                    <TableCell className="text-white">{rate.costHr}</TableCell>
                    <TableCell className="text-white">{rate.billHr}</TableCell>
                    <TableCell className="text-white">{rate.effective}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

// Job Defaults Content
function JobDefaultsContent() {
  const [certEnforced, setCertEnforced] = useState(true)

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white">Job defaults</h1>
        <p className="text-sm text-zinc-500">Tenant-wide options for the Jobs module.</p>
      </div>

      {/* Settings */}
      <div className="border-t border-zinc-800 pt-6">
        <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6 max-w-xl">
          <h3 className="text-sm font-semibold text-white mb-2">Certification enforcement</h3>
          <p className="text-sm text-zinc-400 mb-4">
            When enabled, employees must hold required certifications before a job assignment can be confirmed (and when adding assignments, if the job type requires certs).
          </p>
          <div className="flex items-center gap-3">
            <span className="text-sm text-zinc-400">Status:</span>
            <span className="text-sm font-medium text-white">{certEnforced ? "Enforced" : "Not enforced"}</span>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setCertEnforced(!certEnforced)}
              className="text-white border-zinc-700 hover:bg-zinc-800"
            >
              Turn {certEnforced ? "off" : "on"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// New Job Form
function NewJobForm({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">New job</h1>
          <p className="text-sm text-zinc-500">Create a work order and assign crew from the job detail page.</p>
        </div>
        <Button 
          onClick={onBack}
          className="text-black bg-white hover:bg-zinc-200"
        >
          Back to jobs
        </Button>
      </div>

      {/* Form */}
      <div className="border-t border-zinc-800 pt-6">
        <div className="max-w-xl space-y-5">
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Title</label>
            <Input className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Description</label>
            <Input className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Client name (legacy)</label>
            <Input className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Site</label>
            <Select>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                <SelectValue placeholder="—" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="abc">abc</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Job type</label>
            <Select>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                <SelectValue placeholder="—" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="finance">finance</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Priority</label>
              <Select defaultValue="normal">
                <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Status</label>
              <Select defaultValue="draft">
                <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Scheduled start (local)</label>
            <Input type="datetime-local" className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Scheduled end (local)</label>
            <Input type="datetime-local" className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
          </div>
          <Button className="text-black bg-white hover:bg-zinc-200">
            Create job
          </Button>
        </div>
      </div>
    </div>
  )
}

// New Client Form
function NewClientForm({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">New client</h1>
          <p className="text-sm text-zinc-500">Create a client record to link to jobs.</p>
        </div>
        <Button onClick={onBack} variant="outline" className="text-white border-zinc-700 bg-transparent hover:bg-zinc-800">
          All clients
        </Button>
      </div>
      <div className="border-t border-zinc-800 pt-6">
        <div className="max-w-4xl space-y-5">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Code</label>
              <Input className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Name</label>
              <Input className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Email</label>
              <Input type="email" className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Phone</label>
              <Input type="tel" className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Address line 1</label>
            <Input className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Address line 2</label>
            <Input className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">City</label>
              <Input className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Region / state</label>
              <Input className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Postal code</label>
              <Input className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Country</label>
              <Input className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Notes</label>
            <Input className="bg-transparent border-zinc-800 text-white focus:border-[#00d4c8]" />
          </div>
          
          <Button className="mt-4 text-black bg-white hover:bg-zinc-200">
            Create client
          </Button>
        </div>
      </div>
    </div>
  )
}

// New Site Form
function NewSiteForm({ onBack }: { onBack: () => void }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  // For optimistic update
  const [, setSites] = useJsonData<any>("sites.json");

  const handleAdd = async () => {
    setSaving(true);
    setError("");
    try {
      const newSite = { name, address, city, region };
      const res = await fetch("/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file: "sites.json", record: newSite })
      });
      if (!res.ok) throw new Error("Failed to save");
      setSites((prev: any[]) => [...prev, newSite]);
      setName("");
      setAddress("");
      setCity("");
      setRegion("");
      onBack();
    } catch (e) {
      setError("Could not save site.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">New site</h1>
          <p className="text-sm text-zinc-500">Add a location that can be linked to jobs.</p>
        </div>
        <Button onClick={onBack} className="text-black bg-white hover:bg-zinc-200">
          Back to sites
        </Button>
      </div>
      <div className="border-t border-zinc-800 pt-6">
        <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6 max-w-xl">
          <h3 className="text-sm font-semibold text-white mb-4">New site</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Name</label>
              <Input value={name} onChange={e => setName(e.target.value)} className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Address line</label>
              <Input value={address} onChange={e => setAddress(e.target.value)} className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">City</label>
                <Input value={city} onChange={e => setCity(e.target.value)} className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">Region</label>
                <Input value={region} onChange={e => setRegion(e.target.value)} className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
              </div>
            </div>
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <Button onClick={handleAdd} disabled={saving || !name} className="text-black bg-white hover:bg-zinc-200">
              {saving ? "Saving..." : "Add site"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// New Job Type Form
function NewJobTypeForm({ onBack }: { onBack: () => void }) {
  const [code, setCode] = useState("")
  const [name, setName] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  // For optimistic update
  const [, setJobTypes] = useJsonData<any>("jobTypes.json")

  const handleAdd = async () => {
    setSaving(true)
    setError("")
    try {
      const res = await fetch("/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file: "jobTypes.json", record: { code, name } })
      })
      if (!res.ok) throw new Error("Failed to save")
      setJobTypes((prev: any[]) => [...prev, { code, name }])
      setCode("")
      setName("")
      onBack()
    } catch (e) {
      setError("Could not save job type.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">New job type</h1>
          <p className="text-sm text-zinc-500">Define a work category and optional certification requirements.</p>
        </div>
        <Button onClick={onBack} className="text-black bg-white hover:bg-zinc-200">
          Back to job types
        </Button>
      </div>
      <div className="border-t border-zinc-800 pt-6">
        <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6 max-w-xl">
          <h3 className="text-sm font-semibold text-white mb-4">New job type</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Code</label>
              <Input value={code} onChange={e => setCode(e.target.value)} className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Name</label>
              <Input value={name} onChange={e => setName(e.target.value)} className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <Button onClick={handleAdd} disabled={saving || !code || !name} className="text-black bg-white hover:bg-zinc-200">
              {saving ? "Saving..." : "Add job type"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// New Rate Band Form
function NewRateBandForm({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-white">New rate band</h1>
          <p className="text-sm text-zinc-500">Define cost and bill rates with an effective date range.</p>
        </div>
        <Button onClick={onBack} className="text-black bg-white hover:bg-zinc-200">
          Back to rates
        </Button>
      </div>
      <div className="border-t border-zinc-800 pt-6">
        <div className="border border-zinc-800 rounded-xl bg-[#161616] p-6 max-w-xl">
          <h3 className="text-sm font-semibold text-white mb-4">New rate band</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Employee</label>
              <Select>
                <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="emp1">Employee 1</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">Cost / hr</label>
                <Input type="number" defaultValue="0" className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">Bill / hr</label>
                <Input type="number" defaultValue="0" className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Currency</label>
              <Input defaultValue="USD" className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">Effective from</label>
                <Input type="date" className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">Effective to (optional)</label>
                <Input type="date" className="bg-zinc-900 border-zinc-800 text-white focus:border-[#00d4c8]" />
              </div>
            </div>
            <Button className="text-black bg-white hover:bg-zinc-200">Save rate</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
