"use client"

import { useState } from "react"
import {
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle,
  ChevronDown,
  Plus,
  Users,
  MapPin,
  Building2,
  Handshake,
  Calendar,
  AlertCircle,
  ArrowRight,
  FileText,
} from "lucide-react"
import { AreaChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, BarChart, Bar } from "recharts"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Progress } from "@/components/ui/progress"
import { DashboardLayout } from "@/components/dashboard-layout"
import Link from "next/link"

// Sample data for leader CRM
const metricsData = [
  { label: "Total Citizens", value: "12,847", change: "+8.2%", trend: "up", icon: Users },
  { label: "Active Cases", value: "234", change: "-5.1%", trend: "down", icon: Handshake },
  { label: "Active Projects", value: "18", change: "+3", trend: "up", icon: Building2 },
  { label: "Avg Response Time", value: "2.4 days", change: "-0.8 days", trend: "up", icon: Clock },
]

const citizenRequestsData = [
  { name: "Jan", requests: 145, resolved: 132 },
  { name: "Feb", requests: 178, resolved: 165 },
  { name: "Mar", requests: 192, resolved: 180 },
  { name: "Apr", requests: 165, resolved: 158 },
  { name: "May", requests: 203, resolved: 195 },
  { name: "Jun", requests: 234, resolved: 220 },
  { name: "Jul", requests: 198, resolved: 185 },
]

const projectProgressData = [
  { name: "Road Construction", progress: 85, budget: "₹45L / ₹50L" },
  { name: "Water Supply", progress: 72, budget: "₹32L / ₹45L" },
  { name: "School Renovation", progress: 95, budget: "₹38L / ₹40L" },
  { name: "Health Center", progress: 60, budget: "₹24L / ₹40L" },
  { name: "Community Hall", progress: 45, budget: "₹18L / ₹40L" },
]

const recentCases = [
  {
    id: "C-2024-001",
    citizen: "Ram Bahadur",
    issue: "Water supply disruption",
    location: "Ward 5, Kathmandu",
    status: "in-progress",
    priority: "high",
    date: "2 hours ago",
    assigned: "Sita Sharma",
  },
  {
    id: "C-2024-002",
    citizen: "Laxmi Devi",
    issue: "Road repair request",
    location: "Ward 3, Kathmandu",
    status: "pending",
    priority: "medium",
    date: "5 hours ago",
    assigned: "Hari Prasad",
  },
  {
    id: "C-2024-003",
    citizen: "Krishna Shrestha",
    issue: "Certificate application",
    location: "Ward 7, Kathmandu",
    status: "resolved",
    priority: "low",
    date: "1 day ago",
    assigned: "Sita Sharma",
  },
  {
    id: "C-2024-004",
    citizen: "Gita Tamang",
    issue: "Electricity connection",
    location: "Ward 2, Kathmandu",
    status: "in-progress",
    priority: "high",
    date: "1 day ago",
    assigned: "Hari Prasad",
  },
  {
    id: "C-2024-005",
    citizen: "Bishnu Rai",
    issue: "Garbage collection",
    location: "Ward 4, Kathmandu",
    status: "pending",
    priority: "medium",
    date: "2 days ago",
    assigned: "Sita Sharma",
  },
]

const upcomingEvents = [
  {
    title: "Constituency Meeting",
    date: "Today, 3:00 PM",
    location: "Community Hall",
    attendees: 45,
  },
  {
    title: "Project Review",
    date: "Tomorrow, 10:00 AM",
    location: "Office",
    attendees: 12,
  },
  {
    title: "Citizen Outreach",
    date: "Jan 28, 2:00 PM",
    location: "Ward 5",
    attendees: 120,
  },
]

const teamMembers = [
  {
    name: "Sita Sharma",
    role: "Case Manager",
    status: "online",
    avatar: "/placeholder.svg?height=32&width=32",
    cases: 45,
  },
  {
    name: "Hari Prasad",
    role: "Project Coordinator",
    status: "online",
    avatar: "/placeholder.svg?height=32&width=32",
    cases: 38,
  },
  {
    name: "Gita Thapa",
    role: "Administrator",
    status: "away",
    avatar: "/placeholder.svg?height=32&width=32",
    cases: 22,
  },
]

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("Last 30 days")

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard Overview</h1>
            <p className="text-gray-600 mt-1">Monitor constituency activities and citizen engagement</p>
          </div>
          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 bg-transparent">
                  {selectedPeriod} <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSelectedPeriod("Last 7 days")}>Last 7 days</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedPeriod("Last 30 days")}>Last 30 days</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedPeriod("Last 90 days")}>Last 90 days</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="/citizens">
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Citizen
              </Button>
            </Link>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-6">
          {metricsData.map((metric, index) => (
            <Card key={index} className="border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <metric.icon className="w-5 h-5 text-purple-600" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}
                  >
                    {metric.trend === "up" ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {metric.change}
                  </div>
                </div>
                <div className="text-2xl font-semibold text-gray-900 mb-1">{metric.value}</div>
                <div className="text-sm text-gray-600">{metric.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="col-span-2 space-y-8">
            {/* Citizen Requests Chart */}
            <Card className="border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold">Citizen Requests Trend</CardTitle>
                    <CardDescription>Monthly citizen requests and resolution rate</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={citizenRequestsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                      <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                      <YAxis stroke="#6b7280" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="requests"
                        stroke="#8b5cf6"
                        fill="#8b5cf6"
                        fillOpacity={0.1}
                        strokeWidth={2}
                        name="Total Requests"
                      />
                      <Area
                        type="monotone"
                        dataKey="resolved"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.1}
                        strokeWidth={2}
                        name="Resolved"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Recent Cases */}
            <Card className="border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold">Recent Citizen Cases</CardTitle>
                    <CardDescription>Latest citizen requests and their status</CardDescription>
                  </div>
                  <Link href="/citizens">
                    <Button variant="outline" size="sm">
                      View All
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-medium text-gray-700">Case ID</TableHead>
                      <TableHead className="font-medium text-gray-700">Citizen</TableHead>
                      <TableHead className="font-medium text-gray-700">Issue</TableHead>
                      <TableHead className="font-medium text-gray-700">Location</TableHead>
                      <TableHead className="font-medium text-gray-700">Status</TableHead>
                      <TableHead className="font-medium text-gray-700">Assigned</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentCases.map((caseItem) => (
                      <TableRow key={caseItem.id} className="hover:bg-gray-50">
                        <TableCell className="font-mono text-sm">{caseItem.id}</TableCell>
                        <TableCell className="font-medium">{caseItem.citizen}</TableCell>
                        <TableCell className="text-gray-600">{caseItem.issue}</TableCell>
                        <TableCell className="text-gray-600">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {caseItem.location}
                          </div>
                        </TableCell>
                        <TableCell>
                          {caseItem.status === "resolved" && (
                            <Badge variant="secondary" className="bg-green-100 text-green-700">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Resolved
                            </Badge>
                          )}
                          {caseItem.status === "in-progress" && (
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                              <Clock className="w-3 h-3 mr-1" />
                              In Progress
                            </Badge>
                          )}
                          {caseItem.status === "pending" && (
                            <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                              <AlertCircle className="w-3 h-3 mr-1" />
                              Pending
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-gray-600">{caseItem.assigned}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Active Projects */}
            <Card className="border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Active Projects</CardTitle>
                  <Link href="/projects">
                    <Button variant="ghost" size="sm">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {projectProgressData.map((project, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">{project.name}</span>
                      <span className="text-xs text-gray-600">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                    <div className="text-xs text-gray-600">{project.budget}</div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card className="border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Upcoming Events</CardTitle>
                  <Link href="/events">
                    <Button variant="ghost" size="sm">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-0">
                {upcomingEvents.map((event, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-gray-900">{event.title}</div>
                      <div className="text-xs text-gray-600 mt-1">{event.date}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-600">{event.location}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-600">{event.attendees} attendees</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Team Status */}
            <Card className="border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Team Status</CardTitle>
                  <Link href="/team">
                    <Button variant="ghost" size="sm">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-0">
                {teamMembers.map((member, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                          member.status === "online" ? "bg-green-500" : "bg-gray-400"
                        }`}
                      ></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-gray-900">{member.name}</div>
                      <div className="text-xs text-gray-600">{member.role}</div>
                      <div className="text-xs text-gray-500 mt-1">{member.cases} active cases</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
