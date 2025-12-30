"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  User,
  Filter,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DashboardLayout } from "@/components/dashboard-layout"
import Link from "next/link"

interface CalendarEvent {
  id: string
  date: string
  time: string
  title: string
  type: "meeting" | "event" | "follow-up" | "project"
  location: string
  citizenName?: string
  status: "scheduled" | "completed" | "cancelled"
}

// Sample events data
const sampleEvents: CalendarEvent[] = [
  {
    id: "1",
    date: "2024-01-20",
    time: "10:00",
    title: "Meeting with Ram Bahadur",
    type: "meeting",
    location: "Office, Kathmandu",
    citizenName: "Ram Bahadur",
    status: "completed",
  },
  {
    id: "2",
    date: "2024-01-21",
    time: "14:00",
    title: "Group Meeting - Road Repair",
    type: "meeting",
    location: "Community Hall, Ward 3",
    status: "completed",
  },
  {
    id: "3",
    date: "2024-01-25",
    time: "15:00",
    title: "Public Consultation - Community Center",
    type: "event",
    location: "Public Park, Ward 4",
    status: "completed",
  },
  {
    id: "4",
    date: "2024-01-26",
    time: "09:00",
    title: "Meeting with Bishnu Rai",
    type: "meeting",
    location: "Office, Kathmandu",
    citizenName: "Bishnu Rai",
    status: "scheduled",
  },
  {
    id: "5",
    date: "2024-01-28",
    time: "11:00",
    title: "Follow-up: Water Supply Issue",
    type: "follow-up",
    location: "Ward 5",
    status: "scheduled",
  },
  {
    id: "6",
    date: "2024-01-30",
    time: "10:00",
    title: "Project Review Meeting",
    type: "project",
    location: "Office",
    status: "scheduled",
  },
]

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState<"month" | "week" | "day">("month")
  const [typeFilter, setTypeFilter] = useState<string>("all")

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Get first day of month and number of days
  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const daysInMonth = lastDayOfMonth.getDate()
  const startingDayOfWeek = firstDayOfMonth.getDay()

  // Get events for a specific date
  const getEventsForDate = (date: Date): CalendarEvent[] => {
    const dateStr = date.toISOString().split("T")[0]
    return sampleEvents.filter((event) => {
      const matchesDate = event.date === dateStr
      const matchesType = typeFilter === "all" || event.type === typeFilter
      return matchesDate && matchesType
    })
  }

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  // Get month name
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "meeting":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "event":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "follow-up":
        return "bg-orange-100 text-orange-700 border-orange-200"
      case "project":
        return "bg-green-100 text-green-700 border-green-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500"
      case "scheduled":
        return "bg-blue-500"
      case "cancelled":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  // Generate calendar days
  const calendarDays: (Date | null)[] = []
  
  // Add empty cells for days before month starts
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null)
  }
  
  // Add all days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(new Date(year, month, day))
  }

  // Get today's date for highlighting
  const today = new Date()
  const isToday = (date: Date | null) => {
    if (!date) return false
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Calendar</h1>
            <p className="text-gray-600 mt-1">View and manage your schedule and events</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={view} onValueChange={(value: "month" | "week" | "day") => setView(value)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">Month</SelectItem>
                <SelectItem value="week">Week</SelectItem>
                <SelectItem value="day">Day</SelectItem>
              </SelectContent>
            </Select>
            <Link href="/meetings">
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Event
              </Button>
            </Link>
          </div>
        </div>

        {/* Calendar Controls */}
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" onClick={goToPreviousMonth}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <h2 className="text-xl font-semibold min-w-[200px] text-center">
                  {monthNames[month]} {year}
                </h2>
                <Button variant="outline" size="icon" onClick={goToNextMonth}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <Button variant="outline" onClick={goToToday} className="ml-4">
                  Today
                </Button>
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="meeting">Meetings</SelectItem>
                  <SelectItem value="event">Events</SelectItem>
                  <SelectItem value="follow-up">Follow-ups</SelectItem>
                  <SelectItem value="project">Projects</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Calendar Grid */}
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="grid grid-cols-7 gap-2">
              {/* Day headers */}
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center font-semibold text-gray-700 py-2">
                  {day}
                </div>
              ))}

              {/* Calendar days */}
              {calendarDays.map((date, index) => {
                if (!date) {
                  return <div key={`empty-${index}`} className="aspect-square" />
                }

                const events = getEventsForDate(date)
                const todayClass = isToday(date) ? "ring-2 ring-purple-500" : ""

                return (
                  <div
                    key={date.toISOString()}
                    className={`aspect-square border border-gray-200 rounded-lg p-2 overflow-y-auto hover:bg-gray-50 ${todayClass}`}
                  >
                    <div
                      className={`text-sm font-medium mb-1 ${
                        isToday(date) ? "text-purple-600" : "text-gray-900"
                      }`}
                    >
                      {date.getDate()}
                    </div>
                    <div className="space-y-1">
                      {events.slice(0, 3).map((event) => (
                        <div
                          key={event.id}
                          className={`text-xs p-1 rounded border ${getEventTypeColor(event.type)} truncate`}
                          title={event.title}
                        >
                          <div className="flex items-center gap-1">
                            <div
                              className={`w-1.5 h-1.5 rounded-full ${getStatusColor(event.status)}`}
                            />
                            <span className="truncate">{event.title}</span>
                          </div>
                        </div>
                      ))}
                      {events.length > 3 && (
                        <div className="text-xs text-gray-500 font-medium">
                          +{events.length - 3} more
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events List */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>Events scheduled for the next 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sampleEvents
                .filter((event) => {
                  const eventDate = new Date(event.date)
                  const today = new Date()
                  const nextWeek = new Date(today)
                  nextWeek.setDate(today.getDate() + 7)
                  return eventDate >= today && eventDate <= nextWeek && event.status === "scheduled"
                })
                .sort((a, b) => {
                  const dateA = new Date(`${a.date} ${a.time}`)
                  const dateB = new Date(`${b.date} ${b.time}`)
                  return dateA.getTime() - dateB.getTime()
                })
                .map((event) => (
                  <div
                    key={event.id}
                    className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <CalendarIcon className="w-6 h-6 text-purple-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{event.title}</h3>
                        <Badge className={getEventTypeColor(event.type)}>{event.type}</Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="w-4 h-4" />
                          {new Date(event.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {event.time}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {event.location}
                        </div>
                        {event.citizenName && (
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {event.citizenName}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <div
                        className={`w-3 h-3 rounded-full ${getStatusColor(event.status)}`}
                        title={event.status}
                      />
                    </div>
                  </div>
                ))}
              {sampleEvents.filter(
                (event) =>
                  new Date(event.date) >= new Date() &&
                  new Date(event.date) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) &&
                  event.status === "scheduled"
              ).length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No upcoming events in the next 7 days
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

