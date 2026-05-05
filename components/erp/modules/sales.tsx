"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, Search, DollarSign, Clock, CheckCircle2, AlertCircle, Mail, Download, Building2, Phone } from "lucide-react"

interface Invoice {
  id: string
  customer: string
  customerEmail: string
  issueDate: string
  dueDate: string
  amount: number
  status: "draft" | "sent" | "paid" | "overdue"
  items: { description: string; quantity: number; price: number }[]
}

const invoices: Invoice[] = [
  { id: "INV-2024-001", customer: "Acme Corp", customerEmail: "billing@acme.com", issueDate: "Dec 01, 2024", dueDate: "Dec 15, 2024", amount: 12500, status: "paid", items: [{ description: "Consulting Services", quantity: 40, price: 250 }, { description: "Software License", quantity: 1, price: 2500 }] },
  { id: "INV-2024-002", customer: "TechStart Inc", customerEmail: "ap@techstart.io", issueDate: "Dec 05, 2024", dueDate: "Dec 20, 2024", amount: 8750, status: "sent", items: [{ description: "Development Services", quantity: 25, price: 300 }, { description: "Maintenance Fee", quantity: 1, price: 1250 }] },
  { id: "INV-2024-003", customer: "Global Industries", customerEmail: "finance@global.com", issueDate: "Nov 28, 2024", dueDate: "Dec 12, 2024", amount: 15200, status: "overdue", items: [{ description: "Equipment Installation", quantity: 1, price: 12000 }, { description: "Training", quantity: 8, price: 400 }] },
  { id: "INV-2024-004", customer: "Startup Labs", customerEmail: "hello@startuplabs.co", issueDate: "Dec 08, 2024", dueDate: "Dec 22, 2024", amount: 4500, status: "draft", items: [{ description: "UI/UX Design", quantity: 15, price: 300 }] },
  { id: "INV-2024-005", customer: "Enterprise Solutions", customerEmail: "accounts@enterprise.com", issueDate: "Dec 02, 2024", dueDate: "Dec 16, 2024", amount: 22000, status: "paid", items: [{ description: "Annual License", quantity: 1, price: 20000 }, { description: "Setup Fee", quantity: 1, price: 2000 }] },
]

const customers = [
  { id: 1, name: "Acme Corp", email: "billing@acme.com", phone: "+1 (555) 111-2222", totalSpent: 45000, invoices: 12, avatar: "https://i.pravatar.cc/150?u=acme" },
  { id: 2, name: "TechStart Inc", email: "ap@techstart.io", phone: "+1 (555) 222-3333", totalSpent: 28500, invoices: 8, avatar: "https://i.pravatar.cc/150?u=techstart" },
  { id: 3, name: "Global Industries", email: "finance@global.com", phone: "+1 (555) 333-4444", totalSpent: 95000, invoices: 24, avatar: "https://i.pravatar.cc/150?u=global" },
  { id: 4, name: "Startup Labs", email: "hello@startuplabs.co", phone: "+1 (555) 444-5555", totalSpent: 12000, invoices: 4, avatar: "https://i.pravatar.cc/150?u=startup" },
  { id: 5, name: "Enterprise Solutions", email: "accounts@enterprise.com", phone: "+1 (555) 555-6666", totalSpent: 156000, invoices: 36, avatar: "https://i.pravatar.cc/150?u=enterprise" },
]

const metrics = [
  { title: "Total Outstanding", value: "$28,450", icon: Clock, color: "text-amber-500" },
  { title: "Overdue Amount", value: "$15,200", icon: AlertCircle, color: "text-destructive" },
  { title: "Paid This Month", value: "$34,500", icon: CheckCircle2, color: "text-emerald-500" },
]

export function SalesModule() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "draft":
        return <Badge variant="secondary">Draft</Badge>
      case "sent":
        return <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Sent</Badge>
      case "paid":
        return <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20">Paid</Badge>
      case "overdue":
        return <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/20">Overdue</Badge>
      default:
        return null
    }
  }

  const filteredInvoices = invoices.filter((inv) =>
    inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.customer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Sales & Invoicing</h1>
      </div>

      <Tabs defaultValue="invoices" className="space-y-6">
        <TabsList className="bg-secondary">
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
        </TabsList>

        {/* Invoices Tab */}
        <TabsContent value="invoices" className="space-y-4">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {metrics.map((metric) => {
              const Icon = metric.icon
              return (
                <Card key={metric.title} className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{metric.title}</p>
                        <p className="text-2xl font-bold mt-1">{metric.value}</p>
                      </div>
                      <div className={`p-3 rounded-lg bg-secondary ${metric.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search invoices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </div>

          <Card className="border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>Invoice #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => (
                  <TableRow
                    key={invoice.id}
                    className="border-border cursor-pointer hover:bg-secondary/50"
                    onClick={() => setSelectedInvoice(invoice)}
                  >
                    <TableCell className="font-mono text-sm">{invoice.id}</TableCell>
                    <TableCell className="font-medium">{invoice.customer}</TableCell>
                    <TableCell className="text-muted-foreground">{invoice.issueDate}</TableCell>
                    <TableCell className="text-muted-foreground">{invoice.dueDate}</TableCell>
                    <TableCell className="text-right font-mono">${invoice.amount.toLocaleString()}</TableCell>
                    <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          {/* Invoice Preview Sheet */}
          <Sheet open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
            <SheetContent className="w-[500px] sm:w-[600px] overflow-y-auto">
              {selectedInvoice && (
                <>
                  <SheetHeader className="mb-6">
                    <div className="flex items-center justify-between">
                      <SheetTitle>Invoice Preview</SheetTitle>
                      {getStatusBadge(selectedInvoice.status)}
                    </div>
                  </SheetHeader>

                  {/* Invoice Document */}
                  <div className="border border-border rounded-lg bg-card p-6 space-y-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-primary">INVOICE</h3>
                        <p className="text-sm text-muted-foreground font-mono mt-1">{selectedInvoice.id}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">ERP System</p>
                        <p className="text-sm text-muted-foreground">123 Business St</p>
                        <p className="text-sm text-muted-foreground">San Francisco, CA 94102</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase">Bill To</p>
                        <p className="font-medium mt-1">{selectedInvoice.customer}</p>
                        <p className="text-sm text-muted-foreground">{selectedInvoice.customerEmail}</p>
                      </div>
                      <div className="text-right">
                        <div className="mb-2">
                          <p className="text-xs text-muted-foreground uppercase">Issue Date</p>
                          <p className="text-sm">{selectedInvoice.issueDate}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase">Due Date</p>
                          <p className="text-sm">{selectedInvoice.dueDate}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Table>
                        <TableHeader>
                          <TableRow className="border-border hover:bg-transparent">
                            <TableHead className="text-xs">Description</TableHead>
                            <TableHead className="text-xs text-center">Qty</TableHead>
                            <TableHead className="text-xs text-right">Price</TableHead>
                            <TableHead className="text-xs text-right">Total</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {selectedInvoice.items.map((item, idx) => (
                            <TableRow key={idx} className="border-border">
                              <TableCell className="text-sm">{item.description}</TableCell>
                              <TableCell className="text-sm text-center">{item.quantity}</TableCell>
                              <TableCell className="text-sm text-right font-mono">${item.price}</TableCell>
                              <TableCell className="text-sm text-right font-mono">${(item.quantity * item.price).toLocaleString()}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-border">
                      <div className="w-48 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Subtotal</span>
                          <span className="font-mono">${selectedInvoice.amount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Tax (0%)</span>
                          <span className="font-mono">$0.00</span>
                        </div>
                        <div className="flex justify-between font-bold pt-2 border-t border-border">
                          <span>Total</span>
                          <span className="font-mono text-primary">${selectedInvoice.amount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 mt-6">
                    <Button className="flex-1">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Email
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </>
              )}
            </SheetContent>
          </Sheet>
        </TabsContent>

        {/* Customers Tab */}
        <TabsContent value="customers" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search customers..." className="pl-10" />
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Customer
            </Button>
          </div>

          <div className="space-y-3">
            {customers.map((customer) => (
              <Card key={customer.id} className="border-border bg-card hover:border-primary/50 transition-colors cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={customer.avatar} />
                        <AvatarFallback>{customer.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium">{customer.name}</h3>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {customer.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {customer.phone}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-8 text-sm">
                      <div className="text-right">
                        <p className="text-muted-foreground">Total Spent</p>
                        <p className="font-bold text-lg font-mono">${customer.totalSpent.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-muted-foreground">Invoices</p>
                        <p className="font-bold text-lg">{customer.invoices}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
