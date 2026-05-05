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
import { Banknote, TrendingUp, TrendingDown, Wallet, Plus, Trash2, ChevronRight, ChevronDown } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { cn } from "@/lib/utils"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"

const cashFlowData = [
  { month: "Jan", inflow: 45000, outflow: 32000 },
  { month: "Feb", inflow: 52000, outflow: 38000 },
  { month: "Mar", inflow: 48000, outflow: 35000 },
  { month: "Apr", inflow: 61000, outflow: 42000 },
  { month: "May", inflow: 55000, outflow: 39000 },
  { month: "Jun", inflow: 67000, outflow: 45000 },
  { month: "Jul", inflow: 72000, outflow: 48000 },
  { month: "Aug", inflow: 69000, outflow: 52000 },
  { month: "Sep", inflow: 78000, outflow: 55000 },
  { month: "Oct", inflow: 82000, outflow: 58000 },
  { month: "Nov", inflow: 88000, outflow: 62000 },
  { month: "Dec", inflow: 95000, outflow: 68000 },
]

const metrics = [
  { title: "Cash on Hand", value: "$284,500", change: "+8.2%", icon: Wallet, color: "text-primary", positive: true },
  { title: "Accounts Receivable", value: "$45,200", change: "-2.1%", icon: TrendingUp, color: "text-emerald-500", positive: false },
  { title: "Accounts Payable", value: "$28,400", change: "+5.4%", icon: TrendingDown, color: "text-amber-500", positive: true },
  { title: "Net Income", value: "$156,800", change: "+12.3%", icon: Banknote, color: "text-cyan-500", positive: true },
]

interface Account {
  code: string
  name: string
  type: string
  balance: number
  children?: Account[]
}

const chartOfAccounts: Account[] = [
  {
    code: "1000",
    name: "Assets",
    type: "Asset",
    balance: 485000,
    children: [
      { code: "1100", name: "Cash & Bank", type: "Asset", balance: 284500 },
      { code: "1200", name: "Accounts Receivable", type: "Asset", balance: 45200 },
      { code: "1300", name: "Inventory", type: "Asset", balance: 155300 },
    ],
  },
  {
    code: "2000",
    name: "Liabilities",
    type: "Liability",
    balance: 128400,
    children: [
      { code: "2100", name: "Accounts Payable", type: "Liability", balance: 28400 },
      { code: "2200", name: "Loans Payable", type: "Liability", balance: 100000 },
    ],
  },
  {
    code: "3000",
    name: "Equity",
    type: "Equity",
    balance: 356600,
    children: [
      { code: "3100", name: "Owner's Capital", type: "Equity", balance: 200000 },
      { code: "3200", name: "Retained Earnings", type: "Equity", balance: 156600 },
    ],
  },
  {
    code: "4000",
    name: "Revenue",
    type: "Revenue",
    balance: 812000,
    children: [
      { code: "4100", name: "Sales Revenue", type: "Revenue", balance: 750000 },
      { code: "4200", name: "Service Revenue", type: "Revenue", balance: 62000 },
    ],
  },
  {
    code: "5000",
    name: "Expenses",
    type: "Expense",
    balance: 655200,
    children: [
      { code: "5100", name: "Cost of Goods Sold", type: "Expense", balance: 450000 },
      { code: "5200", name: "Operating Expenses", type: "Expense", balance: 205200 },
    ],
  },
]

const journalEntries = [
  { id: "JE-001", date: "Dec 10, 2024", description: "Office supplies purchase", debit: 1250, credit: 1250, status: "posted" },
  { id: "JE-002", date: "Dec 09, 2024", description: "Client payment received", debit: 5000, credit: 5000, status: "posted" },
  { id: "JE-003", date: "Dec 08, 2024", description: "Payroll disbursement", debit: 25000, credit: 25000, status: "posted" },
  { id: "JE-004", date: "Dec 07, 2024", description: "Inventory adjustment", debit: 800, credit: 800, status: "draft" },
  { id: "JE-005", date: "Dec 06, 2024", description: "Utility payment", debit: 450, credit: 450, status: "posted" },
]

export function AccountingModule() {
  const [expandedAccounts, setExpandedAccounts] = useState<string[]>(["1000", "2000"])
  const [isNewEntryOpen, setIsNewEntryOpen] = useState(false)
  const [entryLines, setEntryLines] = useState([
    { account: "", debit: "", credit: "" },
    { account: "", debit: "", credit: "" },
  ])

  const toggleExpand = (code: string) => {
    setExpandedAccounts((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    )
  }

  const addEntryLine = () => {
    setEntryLines([...entryLines, { account: "", debit: "", credit: "" }])
  }

  const removeEntryLine = (index: number) => {
    if (entryLines.length > 2) {
      setEntryLines(entryLines.filter((_, i) => i !== index))
    }
  }

  const calculateTotals = () => {
    const totalDebit = entryLines.reduce((sum, line) => sum + (parseFloat(line.debit) || 0), 0)
    const totalCredit = entryLines.reduce((sum, line) => sum + (parseFloat(line.credit) || 0), 0)
    return { totalDebit, totalCredit, balanced: totalDebit === totalCredit && totalDebit > 0 }
  }

  const renderAccountRow = (account: Account, level: number = 0) => {
    const hasChildren = account.children && account.children.length > 0
    const isExpanded = expandedAccounts.includes(account.code)

    return (
      <>
        <TableRow key={account.code} className="border-border">
          <TableCell>
            <div className="flex items-center" style={{ paddingLeft: `${level * 20}px` }}>
              {hasChildren && (
                <button
                  onClick={() => toggleExpand(account.code)}
                  className="p-1 hover:bg-secondary rounded mr-1"
                >
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
              )}
              {!hasChildren && <span className="w-6" />}
              <span className="font-mono text-sm text-muted-foreground">{account.code}</span>
            </div>
          </TableCell>
          <TableCell className={cn(hasChildren && "font-medium")}>{account.name}</TableCell>
          <TableCell>
            <Badge variant="secondary" className="text-xs">
              {account.type}
            </Badge>
          </TableCell>
          <TableCell className="text-right font-mono">
            ${account.balance.toLocaleString()}
          </TableCell>
        </TableRow>
        {hasChildren && isExpanded && account.children?.map((child) => renderAccountRow(child, level + 1))}
      </>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Accounting</h1>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList className="bg-secondary">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="chart-of-accounts">Chart of Accounts</TabsTrigger>
          <TabsTrigger value="journal">Journal Entries</TabsTrigger>
        </TabsList>

        {/* Dashboard Tab */}
        <TabsContent value="dashboard" className="space-y-6">
          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((metric) => {
              const Icon = metric.icon
              return (
                <Card key={metric.title} className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{metric.title}</p>
                        <p className="text-2xl font-bold mt-1">{metric.value}</p>
                        <p className={cn("text-xs mt-1", metric.positive ? "text-emerald-500" : "text-destructive")}>
                          {metric.change}
                        </p>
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

          {/* Cash Flow Chart */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-base">Cash Flow (Last 12 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={cashFlowData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                    <XAxis dataKey="month" stroke="#888" fontSize={12} />
                    <YAxis stroke="#888" fontSize={12} tickFormatter={(value) => `$${value / 1000}k`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e1e1e",
                        border: "1px solid #2a2a2a",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                    />
                    <Line type="monotone" dataKey="inflow" stroke="#00d4c8" strokeWidth={2} dot={false} name="Inflow" />
                    <Line type="monotone" dataKey="outflow" stroke="#ef4444" strokeWidth={2} dot={false} name="Outflow" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Cash Inflow</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <span className="text-sm text-muted-foreground">Cash Outflow</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Chart of Accounts Tab */}
        <TabsContent value="chart-of-accounts">
          <Card className="border-border bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Chart of Accounts</CardTitle>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Account
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="w-[150px]">Code</TableHead>
                    <TableHead>Account Name</TableHead>
                    <TableHead className="w-[120px]">Type</TableHead>
                    <TableHead className="text-right w-[150px]">Balance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {chartOfAccounts.map((account) => renderAccountRow(account))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Journal Entries Tab */}
        <TabsContent value="journal" className="space-y-4">
          <div className="flex items-center justify-between">
            <div />
            <Dialog open={isNewEntryOpen} onOpenChange={setIsNewEntryOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  New Journal Entry
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>New Journal Entry</DialogTitle>
                  <DialogDescription>
                    Create a new journal entry. Debits must equal credits.
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup>
                  <div className="grid grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel>Date</FieldLabel>
                      <Input type="date" />
                    </Field>
                    <Field>
                      <FieldLabel>Reference</FieldLabel>
                      <Input placeholder="Optional reference" />
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel>Description</FieldLabel>
                    <Input placeholder="Enter description" />
                  </Field>
                  <div>
                    <FieldLabel className="mb-2">Entry Lines</FieldLabel>
                    <div className="space-y-2">
                      <div className="grid grid-cols-[1fr,100px,100px,40px] gap-2 text-sm font-medium text-muted-foreground">
                        <span>Account</span>
                        <span>Debit</span>
                        <span>Credit</span>
                        <span />
                      </div>
                      {entryLines.map((line, index) => (
                        <div key={index} className="grid grid-cols-[1fr,100px,100px,40px] gap-2">
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select account" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1100">1100 - Cash & Bank</SelectItem>
                              <SelectItem value="1200">1200 - Accounts Receivable</SelectItem>
                              <SelectItem value="2100">2100 - Accounts Payable</SelectItem>
                              <SelectItem value="4100">4100 - Sales Revenue</SelectItem>
                              <SelectItem value="5100">5100 - Cost of Goods Sold</SelectItem>
                            </SelectContent>
                          </Select>
                          <Input
                            type="number"
                            placeholder="0.00"
                            value={line.debit}
                            onChange={(e) => {
                              const newLines = [...entryLines]
                              newLines[index].debit = e.target.value
                              setEntryLines(newLines)
                            }}
                          />
                          <Input
                            type="number"
                            placeholder="0.00"
                            value={line.credit}
                            onChange={(e) => {
                              const newLines = [...entryLines]
                              newLines[index].credit = e.target.value
                              setEntryLines(newLines)
                            }}
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeEntryLine(index)}
                            disabled={entryLines.length <= 2}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="mt-2" onClick={addEntryLine}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Line
                    </Button>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Total: </span>
                      <span className="font-mono">
                        Debit ${calculateTotals().totalDebit.toFixed(2)} | Credit ${calculateTotals().totalCredit.toFixed(2)}
                      </span>
                      {calculateTotals().balanced ? (
                        <Badge className="ml-2 bg-emerald-500/10 text-emerald-500">Balanced</Badge>
                      ) : calculateTotals().totalDebit > 0 || calculateTotals().totalCredit > 0 ? (
                        <Badge className="ml-2 bg-destructive/10 text-destructive">Unbalanced</Badge>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" onClick={() => setIsNewEntryOpen(false)}>
                      Cancel
                    </Button>
                    <Button disabled={!calculateTotals().balanced} onClick={() => setIsNewEntryOpen(false)}>
                      Post Entry
                    </Button>
                  </div>
                </FieldGroup>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>Entry ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Debit</TableHead>
                  <TableHead className="text-right">Credit</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {journalEntries.map((entry) => (
                  <TableRow key={entry.id} className="border-border">
                    <TableCell className="font-mono text-sm text-muted-foreground">{entry.id}</TableCell>
                    <TableCell>{entry.date}</TableCell>
                    <TableCell className="font-medium">{entry.description}</TableCell>
                    <TableCell className="text-right font-mono">${entry.debit.toLocaleString()}</TableCell>
                    <TableCell className="text-right font-mono">${entry.credit.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge
                        className={
                          entry.status === "posted"
                            ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20"
                            : "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20"
                        }
                      >
                        {entry.status === "posted" ? "Posted" : "Draft"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
