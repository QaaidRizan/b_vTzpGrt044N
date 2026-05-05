"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
import { Package, AlertTriangle, DollarSign, Search, ScanLine, Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"

const inventoryItems = [
  { id: 1, sku: "SKU-001", name: "MacBook Pro 16\"", category: "Electronics", quantity: 25, status: "in-stock", price: 2499 },
  { id: 2, sku: "SKU-002", name: "Dell Monitor 27\"", category: "Electronics", quantity: 8, status: "low-stock", price: 399 },
  { id: 3, sku: "SKU-003", name: "Office Chair Ergonomic", category: "Furniture", quantity: 45, status: "in-stock", price: 299 },
  { id: 4, sku: "SKU-004", name: "Wireless Mouse", category: "Accessories", quantity: 0, status: "out-of-stock", price: 79 },
  { id: 5, sku: "SKU-005", name: "USB-C Hub", category: "Accessories", quantity: 3, status: "low-stock", price: 89 },
  { id: 6, sku: "SKU-006", name: "Standing Desk", category: "Furniture", quantity: 15, status: "in-stock", price: 599 },
  { id: 7, sku: "SKU-007", name: "Mechanical Keyboard", category: "Accessories", quantity: 32, status: "in-stock", price: 149 },
  { id: 8, sku: "SKU-008", name: "Webcam HD 1080p", category: "Electronics", quantity: 5, status: "low-stock", price: 129 },
]

const metrics = [
  { title: "Total Items", value: "2,456", icon: Package, color: "text-primary" },
  { title: "Low Stock Alerts", value: "12", icon: AlertTriangle, color: "text-amber-500" },
  { title: "Total Value", value: "$245,890", icon: DollarSign, color: "text-emerald-500" },
]

export function InventoryModule() {
  const [searchQuery, setSearchQuery] = useState("")
  const [locationFilter, setLocationFilter] = useState("all")
  const [adjustStockItem, setAdjustStockItem] = useState<typeof inventoryItems[0] | null>(null)
  const [adjustmentType, setAdjustmentType] = useState<"add" | "subtract">("add")
  const [adjustmentQuantity, setAdjustmentQuantity] = useState("")
  const [adjustmentReason, setAdjustmentReason] = useState("")

  const filteredItems = inventoryItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "in-stock":
        return <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20">In Stock</Badge>
      case "low-stock":
        return <Badge className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20">Low Stock</Badge>
      case "out-of-stock":
        return <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/20">Out of Stock</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Inventory Management</h1>
      </div>

      {/* Top Action Bar */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by SKU or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Location/Warehouse" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="warehouse-a">Warehouse A</SelectItem>
            <SelectItem value="warehouse-b">Warehouse B</SelectItem>
            <SelectItem value="store-1">Store 1</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <ScanLine className="h-4 w-4 mr-2" />
          Scan Barcode
        </Button>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </div>

      {/* Metric Cards */}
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

      {/* Inventory Table */}
      <Card className="border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead>Item</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.map((item) => (
              <TableRow key={item.id} className="border-border">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                      <Package className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <span className="font-medium">{item.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground font-mono text-sm">{item.sku}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>
                  <span className={cn(
                    "font-medium",
                    item.quantity === 0 && "text-destructive",
                    item.quantity > 0 && item.quantity <= 10 && "text-amber-500"
                  )}>
                    {item.quantity}
                  </span>
                </TableCell>
                <TableCell>{getStatusBadge(item.status)}</TableCell>
                <TableCell>${item.price.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setAdjustStockItem(item)}
                      >
                        Adjust Stock
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Adjust Stock</DialogTitle>
                        <DialogDescription>
                          {item.name} ({item.sku}) - Current quantity: {item.quantity}
                        </DialogDescription>
                      </DialogHeader>
                      <FieldGroup>
                        <Field>
                          <FieldLabel>Adjustment Type</FieldLabel>
                          <div className="flex gap-2">
                            <Button
                              variant={adjustmentType === "add" ? "default" : "outline"}
                              className="flex-1"
                              onClick={() => setAdjustmentType("add")}
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Add
                            </Button>
                            <Button
                              variant={adjustmentType === "subtract" ? "default" : "outline"}
                              className="flex-1"
                              onClick={() => setAdjustmentType("subtract")}
                            >
                              <Minus className="h-4 w-4 mr-2" />
                              Subtract
                            </Button>
                          </div>
                        </Field>
                        <Field>
                          <FieldLabel>Quantity</FieldLabel>
                          <Input
                            type="number"
                            placeholder="Enter quantity"
                            value={adjustmentQuantity}
                            onChange={(e) => setAdjustmentQuantity(e.target.value)}
                          />
                        </Field>
                        <Field>
                          <FieldLabel>Reason</FieldLabel>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select reason" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="restock">Restock</SelectItem>
                              <SelectItem value="damaged">Damaged</SelectItem>
                              <SelectItem value="sold">Sold</SelectItem>
                              <SelectItem value="returned">Returned</SelectItem>
                              <SelectItem value="adjustment">Inventory Adjustment</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                        <Field>
                          <FieldLabel>Notes (Optional)</FieldLabel>
                          <Textarea
                            placeholder="Add any additional notes..."
                            value={adjustmentReason}
                            onChange={(e) => setAdjustmentReason(e.target.value)}
                          />
                        </Field>
                        <div className="flex justify-end gap-2 pt-2">
                          <Button variant="outline">Cancel</Button>
                          <Button>Confirm Adjustment</Button>
                        </div>
                      </FieldGroup>
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
