"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Users, Briefcase, AlertTriangle, TrendingUp } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const activityData = [
  { day: "Mon", tasks: 12, orders: 8 },
  { day: "Tue", tasks: 19, orders: 14 },
  { day: "Wed", tasks: 15, orders: 10 },
  { day: "Thu", tasks: 22, orders: 18 },
  { day: "Fri", tasks: 18, orders: 12 },
  { day: "Sat", tasks: 8, orders: 5 },
  { day: "Sun", tasks: 5, orders: 3 },
]

const jobStatusData = [
  { name: "Completed", value: 45, color: "#00d4c8" },
  { name: "In Progress", value: 30, color: "#06b6d4" },
  { name: "In Review", value: 15, color: "#8b5cf6" },
  { name: "Unassigned", value: 10, color: "#6b7280" },
]

const recentActivities = [
  { id: 1, activity: "New employee added", user: "Sarah Johnson", date: "2 mins ago", status: "success" },
  { id: 2, activity: "Invoice #1024 sent", user: "Mike Chen", date: "15 mins ago", status: "info" },
  { id: 3, activity: "Low stock alert: SKU-4521", user: "System", date: "1 hour ago", status: "warning" },
  { id: 4, activity: "Job #892 completed", user: "Alex Rivera", date: "2 hours ago", status: "success" },
  { id: 5, activity: "PO #456 approved", user: "Emma Wilson", date: "3 hours ago", status: "info" },
]

const metrics = [
  {
    title: "Active Employees",
    value: "142",
    change: "+3 this month",
    icon: Users,
    color: "text-primary",
  },
  {
    title: "Open Jobs",
    value: "24",
    change: "5 due today",
    icon: Briefcase,
    color: "text-cyan-500",
  },
  {
    title: "Low Stock Items",
    value: "12",
    change: "Needs attention",
    icon: AlertTriangle,
    color: "text-amber-500",
  },
  {
    title: "Monthly Revenue",
    value: "$124,500",
    change: "+12% vs last month",
    icon: TrendingUp,
    color: "text-emerald-500",
  },
]

export function DashboardModule() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold">Welcome back, Admin</h1>
        <p className="text-muted-foreground">{today}</p>
      </div>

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
                    <p className="text-xs text-muted-foreground mt-1">{metric.change}</p>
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-base">Activity (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                  <XAxis dataKey="day" stroke="#888" fontSize={12} />
                  <YAxis stroke="#888" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e1e1e",
                      border: "1px solid #2a2a2a",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="tasks" fill="#00d4c8" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="orders" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-base">Job Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={jobStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {jobStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e1e1e",
                      border: "1px solid #2a2a2a",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {jobStatusData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-base">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Activity</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivities.map((activity) => (
                <TableRow key={activity.id} className="border-border">
                  <TableCell className="font-medium">{activity.activity}</TableCell>
                  <TableCell className="text-muted-foreground">{activity.user}</TableCell>
                  <TableCell className="text-muted-foreground">{activity.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        activity.status === "success"
                          ? "default"
                          : activity.status === "warning"
                          ? "destructive"
                          : "secondary"
                      }
                      className={
                        activity.status === "success"
                          ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20"
                          : activity.status === "warning"
                          ? "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20"
                          : "bg-primary/10 text-primary hover:bg-primary/20"
                      }
                    >
                      {activity.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
