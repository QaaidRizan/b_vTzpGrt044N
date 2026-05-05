"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Settings2, Users, Puzzle, FileText, Plus, GripVertical, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"

const settingsNav = [
  { id: "general", label: "General", icon: Settings2 },
  { id: "users", label: "Users & Roles", icon: Users },
  { id: "modules", label: "Modules", icon: Puzzle },
  { id: "custom-fields", label: "Custom Fields", icon: FileText },
]

const users = [
  { id: 1, name: "Admin User", email: "admin@company.com", role: "Administrator", lastActive: "Just now", status: "active", avatar: "https://i.pravatar.cc/150?u=admin" },
  { id: 2, name: "Sarah Johnson", email: "sarah@company.com", role: "Manager", lastActive: "2 hours ago", status: "active", avatar: "https://i.pravatar.cc/150?u=sarah" },
  { id: 3, name: "Mike Chen", email: "mike@company.com", role: "Employee", lastActive: "1 day ago", status: "active", avatar: "https://i.pravatar.cc/150?u=mike" },
  { id: 4, name: "Emma Wilson", email: "emma@company.com", role: "Employee", lastActive: "3 days ago", status: "inactive", avatar: "https://i.pravatar.cc/150?u=emma" },
]

const modules = [
  { id: "hr", name: "Human Resources", description: "Manage employees, attendance, and leave requests", enabled: true },
  { id: "inventory", name: "Inventory Management", description: "Track stock levels, items, and warehouses", enabled: true },
  { id: "jobs", name: "Jobs & Work Orders", description: "Dispatch, schedule, and track jobs", enabled: true },
  { id: "accounting", name: "Accounting", description: "Manage ledgers, chart of accounts, and journals", enabled: true },
  { id: "purchasing", name: "Purchasing", description: "Manage suppliers and purchase orders", enabled: true },
  { id: "sales", name: "Sales & Invoicing", description: "Create and manage invoices and customers", enabled: true },
]

const customFields = [
  { id: 1, name: "Employee ID", entity: "Employee", type: "Text", required: true },
  { id: 2, name: "Forklift Certification", entity: "Employee", type: "Yes/No", required: false },
  { id: 3, name: "Emergency Contact", entity: "Employee", type: "Text", required: true },
  { id: 4, name: "Warranty End Date", entity: "Inventory Item", type: "Date", required: false },
  { id: 5, name: "Customer Priority", entity: "Customer", type: "Dropdown", required: false },
]

export function SettingsModule() {
  const [activeSection, setActiveSection] = useState("general")
  const [moduleStates, setModuleStates] = useState<Record<string, boolean>>(
    Object.fromEntries(modules.map((m) => [m.id, m.enabled]))
  )
  const [isInviteUserOpen, setIsInviteUserOpen] = useState(false)

  const toggleModule = (moduleId: string) => {
    setModuleStates((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }))
  }

  return (
    <div className="flex gap-6">
      {/* Settings Sidebar */}
      <aside className="w-56 shrink-0">
        <nav className="space-y-1">
          {settingsNav.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Settings Content */}
      <div className="flex-1 space-y-6">
        {/* General Settings */}
        {activeSection === "general" && (
          <>
            <div>
              <h2 className="text-xl font-bold">General Settings</h2>
              <p className="text-muted-foreground text-sm">Configure your workspace settings</p>
            </div>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-base">Workspace Information</CardTitle>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel>Company Name</FieldLabel>
                    <Input defaultValue="Acme Corporation" />
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel>Timezone</FieldLabel>
                      <Select defaultValue="pst">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="utc">UTC</SelectItem>
                          <SelectItem value="est">Eastern Time</SelectItem>
                          <SelectItem value="pst">Pacific Time</SelectItem>
                          <SelectItem value="cet">Central European Time</SelectItem>
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field>
                      <FieldLabel>Currency</FieldLabel>
                      <Select defaultValue="usd">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usd">USD ($)</SelectItem>
                          <SelectItem value="eur">EUR</SelectItem>
                          <SelectItem value="gbp">GBP</SelectItem>
                          <SelectItem value="cad">CAD ($)</SelectItem>
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel>Date Format</FieldLabel>
                    <Select defaultValue="mdy">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                        <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                        <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <div className="flex justify-end pt-2">
                    <Button>Save Changes</Button>
                  </div>
                </FieldGroup>
              </CardContent>
            </Card>
          </>
        )}

        {/* Users & Roles */}
        {activeSection === "users" && (
          <>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Users & Roles</h2>
                <p className="text-muted-foreground text-sm">Manage workspace users and permissions</p>
              </div>
              <Dialog open={isInviteUserOpen} onOpenChange={setIsInviteUserOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Invite User
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Invite New User</DialogTitle>
                    <DialogDescription>
                      Send an invitation to join your workspace
                    </DialogDescription>
                  </DialogHeader>
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Email Address</FieldLabel>
                      <Input type="email" placeholder="email@company.com" />
                    </Field>
                    <Field>
                      <FieldLabel>Role</FieldLabel>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Administrator</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                          <SelectItem value="employee">Employee</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                    </Field>
                    <div className="flex justify-end gap-2 pt-2">
                      <Button variant="outline" onClick={() => setIsInviteUserOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={() => setIsInviteUserOpen(false)}>Send Invitation</Button>
                    </div>
                  </FieldGroup>
                </DialogContent>
              </Dialog>
            </div>

            <Card className="border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} className="border-border">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>{user.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{user.role}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{user.lastActive}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            user.status === "active"
                              ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20"
                              : "bg-secondary text-muted-foreground"
                          }
                        >
                          {user.status === "active" ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          Edit
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </>
        )}

        {/* Modules */}
        {activeSection === "modules" && (
          <>
            <div>
              <h2 className="text-xl font-bold">Modules</h2>
              <p className="text-muted-foreground text-sm">Enable or disable system modules</p>
            </div>

            <div className="space-y-4">
              {modules.map((module) => (
                <Card key={module.id} className="border-border bg-card">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-secondary">
                          <Puzzle className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium">{module.name}</h3>
                          <p className="text-sm text-muted-foreground">{module.description}</p>
                        </div>
                      </div>
                      <Switch
                        checked={moduleStates[module.id]}
                        onCheckedChange={() => toggleModule(module.id)}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* Custom Fields */}
        {activeSection === "custom-fields" && (
          <>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Custom Fields</h2>
                <p className="text-muted-foreground text-sm">Define dynamic fields for your entities</p>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Field
              </Button>
            </div>

            <Card className="border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="w-8" />
                    <TableHead>Field Name</TableHead>
                    <TableHead>Entity</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Required</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customFields.map((field) => (
                    <TableRow key={field.id} className="border-border">
                      <TableCell>
                        <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                      </TableCell>
                      <TableCell className="font-medium">{field.name}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{field.entity}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{field.type}</TableCell>
                      <TableCell>
                        {field.required ? (
                          <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Yes</Badge>
                        ) : (
                          <span className="text-muted-foreground">No</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                          <Button variant="ghost" size="icon" className="text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
