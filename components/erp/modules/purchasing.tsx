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
import { Plus, Search, Star, Building2, Phone, Mail, Package } from "lucide-react"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"

const purchaseOrders = [
  { id: "PO-2024-001", supplier: "Tech Supplies Inc.", date: "Dec 10, 2024", expectedDelivery: "Dec 18, 2024", total: 12500, status: "sent" },
  { id: "PO-2024-002", supplier: "Office Depot", date: "Dec 09, 2024", expectedDelivery: "Dec 15, 2024", total: 3200, status: "partially-received" },
  { id: "PO-2024-003", supplier: "Industrial Parts Co.", date: "Dec 08, 2024", expectedDelivery: "Dec 20, 2024", total: 28750, status: "draft" },
  { id: "PO-2024-004", supplier: "Global Electronics", date: "Dec 05, 2024", expectedDelivery: "Dec 12, 2024", total: 8900, status: "fulfilled" },
  { id: "PO-2024-005", supplier: "Premium Furniture", date: "Dec 03, 2024", expectedDelivery: "Dec 17, 2024", total: 15600, status: "sent" },
]

const suppliers = [
  { id: 1, name: "Tech Supplies Inc.", contact: "John Smith", email: "john@techsupplies.com", phone: "+1 (555) 123-4567", rating: 4.8, activePOs: 3, category: "Electronics" },
  { id: 2, name: "Office Depot", contact: "Sarah Miller", email: "sarah@officedepot.com", phone: "+1 (555) 234-5678", rating: 4.5, activePOs: 1, category: "Office Supplies" },
  { id: 3, name: "Industrial Parts Co.", contact: "Mike Johnson", email: "mike@industrialparts.com", phone: "+1 (555) 345-6789", rating: 4.2, activePOs: 2, category: "Industrial" },
  { id: 4, name: "Global Electronics", contact: "Emma Davis", email: "emma@globalelec.com", phone: "+1 (555) 456-7890", rating: 4.9, activePOs: 0, category: "Electronics" },
  { id: 5, name: "Premium Furniture", contact: "Alex Brown", email: "alex@premfurn.com", phone: "+1 (555) 567-8901", rating: 4.6, activePOs: 1, category: "Furniture" },
  { id: 6, name: "Quick Logistics", contact: "Jordan Lee", email: "jordan@quicklog.com", phone: "+1 (555) 678-9012", rating: 4.3, activePOs: 0, category: "Logistics" },
]

export function PurchasingModule() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isCreatePOOpen, setIsCreatePOOpen] = useState(false)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "draft":
        return <Badge variant="secondary">Draft</Badge>
      case "sent":
        return <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Sent</Badge>
      case "partially-received":
        return <Badge className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20">Partially Received</Badge>
      case "fulfilled":
        return <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20">Fulfilled</Badge>
      default:
        return null
    }
  }

  const filteredPOs = purchaseOrders.filter((po) => {
    const matchesSearch = po.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      po.supplier.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || po.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-3 w-3 ${star <= rating ? "text-amber-400 fill-amber-400" : "text-muted-foreground"}`}
          />
        ))}
        <span className="text-sm ml-1">{rating.toFixed(1)}</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Purchasing & Procurement</h1>
      </div>

      <Tabs defaultValue="orders" className="space-y-6">
        <TabsList className="bg-secondary">
          <TabsTrigger value="orders">Purchase Orders</TabsTrigger>
          <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
        </TabsList>

        {/* Purchase Orders Tab */}
        <TabsContent value="orders" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search PO or supplier..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Input type="date" className="w-40" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="partially-received">Partially Received</SelectItem>
                  <SelectItem value="fulfilled">Fulfilled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Dialog open={isCreatePOOpen} onOpenChange={setIsCreatePOOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create PO
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create Purchase Order</DialogTitle>
                  <DialogDescription>
                    Create a new purchase order for a supplier
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup>
                  <div className="grid grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel>Supplier</FieldLabel>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select supplier" />
                        </SelectTrigger>
                        <SelectContent>
                          {suppliers.map((supplier) => (
                            <SelectItem key={supplier.id} value={supplier.id.toString()}>
                              {supplier.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field>
                      <FieldLabel>Expected Delivery</FieldLabel>
                      <Input type="date" />
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel>Shipping Terms</FieldLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select shipping terms" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fob">FOB Origin</SelectItem>
                        <SelectItem value="fob-dest">FOB Destination</SelectItem>
                        <SelectItem value="cif">CIF</SelectItem>
                        <SelectItem value="exw">EXW</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <div>
                    <FieldLabel className="mb-2">Line Items</FieldLabel>
                    <div className="space-y-2">
                      <div className="grid grid-cols-[2fr,1fr,1fr,1fr] gap-2 text-sm font-medium text-muted-foreground">
                        <span>Item</span>
                        <span>Quantity</span>
                        <span>Unit Price</span>
                        <span>Total</span>
                      </div>
                      <div className="grid grid-cols-[2fr,1fr,1fr,1fr] gap-2">
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select item" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="laptop">MacBook Pro 16"</SelectItem>
                            <SelectItem value="monitor">Dell Monitor 27"</SelectItem>
                            <SelectItem value="keyboard">Mechanical Keyboard</SelectItem>
                          </SelectContent>
                        </Select>
                        <Input type="number" placeholder="0" />
                        <Input placeholder="$0.00" />
                        <Input placeholder="$0.00" disabled className="bg-secondary" />
                      </div>
                      <div className="grid grid-cols-[2fr,1fr,1fr,1fr] gap-2">
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select item" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="laptop">MacBook Pro 16"</SelectItem>
                            <SelectItem value="monitor">Dell Monitor 27"</SelectItem>
                            <SelectItem value="keyboard">Mechanical Keyboard</SelectItem>
                          </SelectContent>
                        </Select>
                        <Input type="number" placeholder="0" />
                        <Input placeholder="$0.00" />
                        <Input placeholder="$0.00" disabled className="bg-secondary" />
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="mt-2">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Item
                    </Button>
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                    <Button variant="outline" onClick={() => setIsCreatePOOpen(false)}>
                      Cancel
                    </Button>
                    <Button variant="outline">Save as Draft</Button>
                    <Button onClick={() => setIsCreatePOOpen(false)}>Create & Send</Button>
                  </div>
                </FieldGroup>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>PO Number</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Expected Delivery</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPOs.map((po) => (
                  <TableRow key={po.id} className="border-border cursor-pointer hover:bg-secondary/50">
                    <TableCell className="font-mono text-sm">{po.id}</TableCell>
                    <TableCell className="font-medium">{po.supplier}</TableCell>
                    <TableCell className="text-muted-foreground">{po.date}</TableCell>
                    <TableCell className="text-muted-foreground">{po.expectedDelivery}</TableCell>
                    <TableCell className="text-right font-mono">${po.total.toLocaleString()}</TableCell>
                    <TableCell>{getStatusBadge(po.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Suppliers Tab */}
        <TabsContent value="suppliers" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search suppliers..." className="pl-10" />
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Supplier
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {suppliers.map((supplier) => (
              <Card key={supplier.id} className="border-border bg-card hover:border-primary/50 transition-colors cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-secondary">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{supplier.name}</CardTitle>
                        <Badge variant="secondary" className="mt-1 text-xs">
                          {supplier.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      {supplier.email}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      {supplier.phone}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    {renderStars(supplier.rating)}
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Package className="h-4 w-4" />
                      {supplier.activePOs} Active POs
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
