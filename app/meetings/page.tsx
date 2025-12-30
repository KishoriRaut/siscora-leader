"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  Edit,
  Trash2,
  User,
  Calendar,
  MapPin,
  Clock,
  FileText,
  Filter,
  MoreHorizontal,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useForm } from "react-hook-form"

interface Meeting {
  id: string
  date: string
  time: string
  citizenName: string
  citizenPhone: string
  location: string
  purpose: string
  topic: string
  notes: string
  followUp: string
  status: "completed" | "scheduled" | "cancelled"
  meetingType: "one-on-one" | "group" | "public" | "office"
}

const initialMeetings: Meeting[] = [
  {
    id: "1",
    date: "2024-01-20",
    time: "10:00",
    citizenName: "Ram Bahadur",
    citizenPhone: "+977-9841234567",
    location: "Office, Kathmandu",
    purpose: "Water supply issue discussion",
    topic: "Infrastructure",
    notes: "Discussed water supply problems in Ward 5. Citizen requested immediate action.",
    followUp: "Schedule site visit with water department",
    status: "completed",
    meetingType: "one-on-one",
  },
  {
    id: "2",
    date: "2024-01-21",
    time: "14:00",
    citizenName: "Laxmi Devi",
    citizenPhone: "+977-9842345678",
    location: "Community Hall, Ward 3",
    purpose: "Road repair request",
    topic: "Infrastructure",
    notes: "Group meeting with 15 citizens about road conditions. All agreed on priority areas.",
    followUp: "Submit proposal to municipality",
    status: "completed",
    meetingType: "group",
  },
  {
    id: "3",
    date: "2024-01-22",
    time: "11:00",
    citizenName: "Krishna Shrestha",
    citizenPhone: "+977-9843456789",
    location: "Office, Kathmandu",
    purpose: "Certificate application assistance",
    topic: "Administrative",
    notes: "Helped citizen with birth certificate application process.",
    followUp: "Follow up on application status",
    status: "completed",
    meetingType: "one-on-one",
  },
  {
    id: "4",
    date: "2024-01-25",
    time: "15:00",
    citizenName: "Gita Tamang",
    citizenPhone: "+977-9844567890",
    location: "Public Park, Ward 4",
    purpose: "Public consultation on new project",
    topic: "Projects",
    notes: "Public meeting with 50+ citizens about new community center project.",
    followUp: "Review feedback and update project plan",
    status: "completed",
    meetingType: "public",
  },
  {
    id: "5",
    date: "2024-01-26",
    time: "09:00",
    citizenName: "Bishnu Rai",
    citizenPhone: "+977-9845678901",
    location: "Office, Kathmandu",
    purpose: "Agricultural support discussion",
    topic: "Agriculture",
    notes: "Discussed government agricultural support programs and subsidies.",
    followUp: "Provide application forms and guidance",
    status: "scheduled",
    meetingType: "one-on-one",
  },
]

const meetingTypes = [
  { value: "one-on-one", label: "One-on-One" },
  { value: "group", label: "Group Meeting" },
  { value: "public", label: "Public Meeting" },
  { value: "office", label: "Office Visit" },
]

const topics = [
  "Infrastructure",
  "Administrative",
  "Projects",
  "Agriculture",
  "Education",
  "Healthcare",
  "Social Welfare",
  "Other",
]

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<Meeting[]>(initialMeetings)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [topicFilter, setTopicFilter] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<Meeting>({
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      time: "",
      citizenName: "",
      citizenPhone: "",
      location: "",
      purpose: "",
      topic: "",
      notes: "",
      followUp: "",
      status: "scheduled",
      meetingType: "one-on-one",
    },
  })

  // Filter meetings
  const filteredMeetings = meetings.filter((meeting) => {
    const matchesSearch =
      meeting.citizenName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.purpose.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.notes.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || meeting.status === statusFilter
    const matchesType = typeFilter === "all" || meeting.meetingType === typeFilter
    const matchesTopic = topicFilter === "all" || meeting.topic === topicFilter

    return matchesSearch && matchesStatus && matchesType && matchesTopic
  })

  // Create new meeting
  const handleCreate = (data: Meeting) => {
    const newMeeting: Meeting = {
      ...data,
      id: Date.now().toString(),
    }
    setMeetings([...meetings, newMeeting])
    setIsCreateDialogOpen(false)
    reset()
  }

  // Edit meeting
  const handleEdit = (meeting: Meeting) => {
    setSelectedMeeting(meeting)
    setValue("date", meeting.date)
    setValue("time", meeting.time)
    setValue("citizenName", meeting.citizenName)
    setValue("citizenPhone", meeting.citizenPhone)
    setValue("location", meeting.location)
    setValue("purpose", meeting.purpose)
    setValue("topic", meeting.topic)
    setValue("notes", meeting.notes)
    setValue("followUp", meeting.followUp)
    setValue("status", meeting.status)
    setValue("meetingType", meeting.meetingType)
    setIsEditDialogOpen(true)
  }

  const handleUpdate = (data: Meeting) => {
    if (selectedMeeting) {
      setMeetings(
        meetings.map((m) =>
          m.id === selectedMeeting.id ? { ...data, id: selectedMeeting.id } : m
        )
      )
      setIsEditDialogOpen(false)
      setSelectedMeeting(null)
      reset()
    }
  }

  // Delete meeting
  const handleDelete = (meeting: Meeting) => {
    setSelectedMeeting(meeting)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (selectedMeeting) {
      setMeetings(meetings.filter((m) => m.id !== selectedMeeting.id))
      setIsDeleteDialogOpen(false)
      setSelectedMeeting(null)
    }
  }

  const openCreateDialog = () => {
    reset({
      date: new Date().toISOString().split("T")[0],
      time: "",
      citizenName: "",
      citizenPhone: "",
      location: "",
      purpose: "",
      topic: "",
      notes: "",
      followUp: "",
      status: "scheduled",
      meetingType: "one-on-one",
    })
    setIsCreateDialogOpen(true)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-700">Completed</Badge>
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-700">Scheduled</Badge>
      case "cancelled":
        return <Badge className="bg-gray-100 text-gray-700">Cancelled</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    const typeLabel = meetingTypes.find((t) => t.value === type)?.label || type
    return <Badge variant="secondary" className="bg-purple-100 text-purple-700">{typeLabel}</Badge>
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Meetings & Interactions</h1>
            <p className="text-gray-600 mt-1">Record and manage meetings with citizens</p>
          </div>
          <Button onClick={openCreateDialog} className="bg-purple-600 hover:bg-purple-700">
            <Plus className="w-4 h-4 mr-2" />
            Record Meeting
          </Button>
        </div>

        {/* Filters */}
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="relative flex-1 min-w-[300px]">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search by citizen name, purpose, location, topic, or notes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {meetingTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={topicFilter} onValueChange={setTopicFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Topics" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Topics</SelectItem>
                  {topics.map((topic) => (
                    <SelectItem key={topic} value={topic}>
                      {topic}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="text-sm text-gray-600 whitespace-nowrap">
                {filteredMeetings.length} meeting{filteredMeetings.length !== 1 ? "s" : ""}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meetings Table */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Meeting Records</CardTitle>
            <CardDescription>View and manage all recorded meetings and interactions</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-medium text-gray-700">Date & Time</TableHead>
                    <TableHead className="font-medium text-gray-700">Citizen</TableHead>
                    <TableHead className="font-medium text-gray-700">Purpose</TableHead>
                    <TableHead className="font-medium text-gray-700">Location</TableHead>
                    <TableHead className="font-medium text-gray-700">Topic</TableHead>
                    <TableHead className="font-medium text-gray-700">Type</TableHead>
                    <TableHead className="font-medium text-gray-700">Status</TableHead>
                    <TableHead className="font-medium text-gray-700 w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMeetings.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-12 text-gray-500">
                        No meetings found. Click "Record Meeting" to create one.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredMeetings.map((meeting) => (
                      <TableRow key={meeting.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm font-medium">
                              <Calendar className="w-3 h-3 text-gray-400" />
                              {new Date(meeting.date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Clock className="w-3 h-3 text-gray-400" />
                              {meeting.time}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 font-medium">
                              <User className="w-3 h-3 text-gray-400" />
                              {meeting.citizenName}
                            </div>
                            <div className="text-xs text-gray-500">{meeting.citizenPhone}</div>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <div className="truncate">{meeting.purpose}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <MapPin className="w-3 h-3 text-gray-400" />
                            <span className="truncate max-w-[150px]">{meeting.location}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{meeting.topic}</Badge>
                        </TableCell>
                        <TableCell>{getTypeBadge(meeting.meetingType)}</TableCell>
                        <TableCell>{getStatusBadge(meeting.status)}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="w-8 h-8">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleEdit(meeting)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDelete(meeting)}
                                className="text-red-600"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Create Dialog */}
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Record New Meeting</DialogTitle>
              <DialogDescription>Record details of your meeting with a citizen</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleCreate)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    {...register("date", { required: "Date is required" })}
                  />
                  {errors.date && (
                    <p className="text-sm text-red-600">{errors.date.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time *</Label>
                  <Input
                    id="time"
                    type="time"
                    {...register("time", { required: "Time is required" })}
                  />
                  {errors.time && (
                    <p className="text-sm text-red-600">{errors.time.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="citizenName">Citizen Name *</Label>
                  <Input
                    id="citizenName"
                    {...register("citizenName", { required: "Citizen name is required" })}
                    placeholder="e.g., Ram Bahadur"
                  />
                  {errors.citizenName && (
                    <p className="text-sm text-red-600">{errors.citizenName.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="citizenPhone">Citizen Phone *</Label>
                  <Input
                    id="citizenPhone"
                    {...register("citizenPhone", { required: "Phone is required" })}
                    placeholder="e.g., +977-9841234567"
                  />
                  {errors.citizenPhone && (
                    <p className="text-sm text-red-600">{errors.citizenPhone.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  {...register("location", { required: "Location is required" })}
                  placeholder="e.g., Office, Kathmandu"
                />
                {errors.location && (
                  <p className="text-sm text-red-600">{errors.location.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose *</Label>
                  <Input
                    id="purpose"
                    {...register("purpose", { required: "Purpose is required" })}
                    placeholder="e.g., Water supply issue discussion"
                  />
                  {errors.purpose && (
                    <p className="text-sm text-red-600">{errors.purpose.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="topic">Topic *</Label>
                  <Select
                    value={watch("topic")}
                    onValueChange={(value) => setValue("topic", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select topic" />
                    </SelectTrigger>
                    <SelectContent>
                      {topics.map((topic) => (
                        <SelectItem key={topic} value={topic}>
                          {topic}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.topic && (
                    <p className="text-sm text-red-600">{errors.topic.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="meetingType">Meeting Type *</Label>
                  <Select
                    value={watch("meetingType")}
                    onValueChange={(value: "one-on-one" | "group" | "public" | "office") =>
                      setValue("meetingType", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {meetingTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={watch("status")}
                    onValueChange={(value: "completed" | "scheduled" | "cancelled") =>
                      setValue("status", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Meeting Notes *</Label>
                <Textarea
                  id="notes"
                  {...register("notes", { required: "Notes are required" })}
                  placeholder="Record what was discussed during the meeting..."
                  rows={4}
                />
                {errors.notes && (
                  <p className="text-sm text-red-600">{errors.notes.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="followUp">Follow-up Actions</Label>
                <Textarea
                  id="followUp"
                  {...register("followUp")}
                  placeholder="Any follow-up actions or next steps..."
                  rows={2}
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsCreateDialogOpen(false)
                    reset()
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                  Record Meeting
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Meeting Record</DialogTitle>
              <DialogDescription>Update the meeting details</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleUpdate)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-date">Date *</Label>
                  <Input
                    id="edit-date"
                    type="date"
                    {...register("date", { required: "Date is required" })}
                  />
                  {errors.date && (
                    <p className="text-sm text-red-600">{errors.date.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-time">Time *</Label>
                  <Input
                    id="edit-time"
                    type="time"
                    {...register("time", { required: "Time is required" })}
                  />
                  {errors.time && (
                    <p className="text-sm text-red-600">{errors.time.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-citizenName">Citizen Name *</Label>
                  <Input
                    id="edit-citizenName"
                    {...register("citizenName", { required: "Citizen name is required" })}
                  />
                  {errors.citizenName && (
                    <p className="text-sm text-red-600">{errors.citizenName.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-citizenPhone">Citizen Phone *</Label>
                  <Input
                    id="edit-citizenPhone"
                    {...register("citizenPhone", { required: "Phone is required" })}
                  />
                  {errors.citizenPhone && (
                    <p className="text-sm text-red-600">{errors.citizenPhone.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-location">Location *</Label>
                <Input
                  id="edit-location"
                  {...register("location", { required: "Location is required" })}
                />
                {errors.location && (
                  <p className="text-sm text-red-600">{errors.location.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-purpose">Purpose *</Label>
                  <Input
                    id="edit-purpose"
                    {...register("purpose", { required: "Purpose is required" })}
                  />
                  {errors.purpose && (
                    <p className="text-sm text-red-600">{errors.purpose.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-topic">Topic *</Label>
                  <Select
                    value={watch("topic")}
                    onValueChange={(value) => setValue("topic", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select topic" />
                    </SelectTrigger>
                    <SelectContent>
                      {topics.map((topic) => (
                        <SelectItem key={topic} value={topic}>
                          {topic}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.topic && (
                    <p className="text-sm text-red-600">{errors.topic.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-meetingType">Meeting Type *</Label>
                  <Select
                    value={watch("meetingType")}
                    onValueChange={(value: "one-on-one" | "group" | "public" | "office") =>
                      setValue("meetingType", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {meetingTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select
                    value={watch("status")}
                    onValueChange={(value: "completed" | "scheduled" | "cancelled") =>
                      setValue("status", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-notes">Meeting Notes *</Label>
                <Textarea
                  id="edit-notes"
                  {...register("notes", { required: "Notes are required" })}
                  rows={4}
                />
                {errors.notes && (
                  <p className="text-sm text-red-600">{errors.notes.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-followUp">Follow-up Actions</Label>
                <Textarea
                  id="edit-followUp"
                  {...register("followUp")}
                  rows={2}
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEditDialogOpen(false)
                    setSelectedMeeting(null)
                    reset()
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                  Update Meeting
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the meeting record with{" "}
                <strong>{selectedMeeting?.citizenName}</strong> on{" "}
                <strong>{selectedMeeting?.date && new Date(selectedMeeting.date).toLocaleDateString()}</strong>.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </DashboardLayout>
  )
}

