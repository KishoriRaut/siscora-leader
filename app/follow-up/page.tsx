"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  User,
  FileText,
  Filter,
  MoreHorizontal,
  ArrowRight,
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
import Link from "next/link"

interface FollowUp {
  id: string
  title: string
  description: string
  relatedMeeting: string
  relatedCitizen: string
  priority: "high" | "medium" | "low"
  dueDate: string
  status: "pending" | "in-progress" | "completed" | "cancelled"
  assignedTo: string
  notes: string
  completedDate?: string
}

const initialFollowUps: FollowUp[] = [
  {
    id: "1",
    title: "Schedule site visit with water department",
    description: "Follow up on water supply issue discussed with Ram Bahadur",
    relatedMeeting: "Meeting with Ram Bahadur - Jan 20",
    relatedCitizen: "Ram Bahadur",
    priority: "high",
    dueDate: "2024-01-25",
    status: "pending",
    assignedTo: "Sita Sharma",
    notes: "Need to coordinate with water department for site inspection",
  },
  {
    id: "2",
    title: "Submit proposal to municipality",
    description: "Submit road repair proposal based on group meeting discussion",
    relatedMeeting: "Group Meeting - Road Repair - Jan 21",
    relatedCitizen: "Laxmi Devi (Group)",
    priority: "high",
    dueDate: "2024-01-28",
    status: "in-progress",
    assignedTo: "Hari Prasad",
    notes: "Draft proposal is ready, needs final review",
  },
  {
    id: "3",
    title: "Follow up on application status",
    description: "Check status of birth certificate application for Krishna Shrestha",
    relatedMeeting: "Meeting with Krishna Shrestha - Jan 22",
    relatedCitizen: "Krishna Shrestha",
    priority: "medium",
    dueDate: "2024-01-27",
    status: "pending",
    assignedTo: "Sita Sharma",
    notes: "Application submitted on Jan 22, check status after 5 days",
  },
  {
    id: "4",
    title: "Review feedback and update project plan",
    description: "Review public consultation feedback for community center project",
    relatedMeeting: "Public Consultation - Community Center - Jan 25",
    relatedCitizen: "Gita Tamang (Public)",
    priority: "high",
    dueDate: "2024-01-30",
    status: "in-progress",
    assignedTo: "Hari Prasad",
    notes: "Received 50+ feedback forms, need to compile and analyze",
  },
  {
    id: "5",
    title: "Provide application forms and guidance",
    description: "Provide agricultural support program application forms to Bishnu Rai",
    relatedMeeting: "Meeting with Bishnu Rai - Jan 26",
    relatedCitizen: "Bishnu Rai",
    priority: "medium",
    dueDate: "2024-01-29",
    status: "pending",
    assignedTo: "Sita Sharma",
    notes: "Forms need to be collected from agriculture department",
  },
  {
    id: "6",
    title: "Update citizen on water issue resolution",
    description: "Inform Ram Bahadur about water supply issue resolution",
    relatedMeeting: "Meeting with Ram Bahadur - Jan 20",
    relatedCitizen: "Ram Bahadur",
    priority: "low",
    dueDate: "2024-01-24",
    status: "completed",
    assignedTo: "Sita Sharma",
    notes: "Issue resolved, citizen informed via phone call",
    completedDate: "2024-01-24",
  },
]

export default function FollowUpPage() {
  const [followUps, setFollowUps] = useState<FollowUp[]>(initialFollowUps)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedFollowUp, setSelectedFollowUp] = useState<FollowUp | null>(null)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FollowUp>({
    defaultValues: {
      title: "",
      description: "",
      relatedMeeting: "",
      relatedCitizen: "",
      priority: "medium",
      dueDate: "",
      status: "pending",
      assignedTo: "",
      notes: "",
    },
  })

  // Filter follow-ups
  const filteredFollowUps = followUps.filter((followUp) => {
    const matchesSearch =
      followUp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      followUp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      followUp.relatedCitizen.toLowerCase().includes(searchQuery.toLowerCase()) ||
      followUp.assignedTo.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || followUp.status === statusFilter
    const matchesPriority = priorityFilter === "all" || followUp.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  // Create new follow-up
  const handleCreate = (data: FollowUp) => {
    const newFollowUp: FollowUp = {
      ...data,
      id: Date.now().toString(),
    }
    setFollowUps([...followUps, newFollowUp])
    setIsCreateDialogOpen(false)
    reset()
  }

  // Edit follow-up
  const handleEdit = (followUp: FollowUp) => {
    setSelectedFollowUp(followUp)
    setValue("title", followUp.title)
    setValue("description", followUp.description)
    setValue("relatedMeeting", followUp.relatedMeeting)
    setValue("relatedCitizen", followUp.relatedCitizen)
    setValue("priority", followUp.priority)
    setValue("dueDate", followUp.dueDate)
    setValue("status", followUp.status)
    setValue("assignedTo", followUp.assignedTo)
    setValue("notes", followUp.notes)
    setIsEditDialogOpen(true)
  }

  const handleUpdate = (data: FollowUp) => {
    if (selectedFollowUp) {
      const updatedData = {
        ...data,
        id: selectedFollowUp.id,
        completedDate: data.status === "completed" && selectedFollowUp.status !== "completed"
          ? new Date().toISOString().split("T")[0]
          : selectedFollowUp.completedDate,
      }
      setFollowUps(
        followUps.map((f) => (f.id === selectedFollowUp.id ? updatedData : f))
      )
      setIsEditDialogOpen(false)
      setSelectedFollowUp(null)
      reset()
    }
  }

  // Delete follow-up
  const handleDelete = (followUp: FollowUp) => {
    setSelectedFollowUp(followUp)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (selectedFollowUp) {
      setFollowUps(followUps.filter((f) => f.id !== selectedFollowUp.id))
      setIsDeleteDialogOpen(false)
      setSelectedFollowUp(null)
    }
  }

  const openCreateDialog = () => {
    reset({
      title: "",
      description: "",
      relatedMeeting: "",
      relatedCitizen: "",
      priority: "medium",
      dueDate: "",
      status: "pending",
      assignedTo: "",
      notes: "",
    })
    setIsCreateDialogOpen(true)
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-100 text-red-700">High</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-700">Medium</Badge>
      case "low":
        return <Badge className="bg-green-100 text-green-700">Low</Badge>
      default:
        return <Badge>{priority}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-700">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>
      case "cancelled":
        return <Badge className="bg-gray-100 text-gray-700">Cancelled</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const isOverdue = (dueDate: string, status: string) => {
    if (status === "completed" || status === "cancelled") return false
    return new Date(dueDate) < new Date()
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Follow-ups</h1>
            <p className="text-gray-600 mt-1">Track and manage follow-up actions from meetings</p>
          </div>
          <Button onClick={openCreateDialog} className="bg-purple-600 hover:bg-purple-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Follow-up
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6">
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Follow-ups</p>
                  <p className="text-2xl font-semibold text-gray-900">{followUps.length}</p>
                </div>
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-2xl font-semibold text-yellow-600">
                    {followUps.filter((f) => f.status === "pending").length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">In Progress</p>
                  <p className="text-2xl font-semibold text-blue-600">
                    {followUps.filter((f) => f.status === "in-progress").length}
                  </p>
                </div>
                <AlertCircle className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-semibold text-green-600">
                    {followUps.filter((f) => f.status === "completed").length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="relative flex-1 min-w-[300px]">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search by title, description, citizen, or assigned to..."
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Priorities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <div className="text-sm text-gray-600 whitespace-nowrap">
                {filteredFollowUps.length} follow-up{filteredFollowUps.length !== 1 ? "s" : ""}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Follow-ups Table */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Follow-up List</CardTitle>
            <CardDescription>View and manage all follow-up actions</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-medium text-gray-700">Title</TableHead>
                    <TableHead className="font-medium text-gray-700">Related To</TableHead>
                    <TableHead className="font-medium text-gray-700">Priority</TableHead>
                    <TableHead className="font-medium text-gray-700">Due Date</TableHead>
                    <TableHead className="font-medium text-gray-700">Assigned To</TableHead>
                    <TableHead className="font-medium text-gray-700">Status</TableHead>
                    <TableHead className="font-medium text-gray-700 w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFollowUps.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-12 text-gray-500">
                        No follow-ups found. Click "Add Follow-up" to create one.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredFollowUps.map((followUp) => (
                      <TableRow
                        key={followUp.id}
                        className={`hover:bg-gray-50 ${
                          isOverdue(followUp.dueDate, followUp.status) ? "bg-red-50" : ""
                        }`}
                      >
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium">{followUp.title}</div>
                            <div className="text-xs text-gray-500 line-clamp-1">
                              {followUp.description}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm font-medium">{followUp.relatedCitizen}</div>
                            <div className="text-xs text-gray-500">{followUp.relatedMeeting}</div>
                          </div>
                        </TableCell>
                        <TableCell>{getPriorityBadge(followUp.priority)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-gray-400" />
                            <span
                              className={
                                isOverdue(followUp.dueDate, followUp.status)
                                  ? "text-red-600 font-medium"
                                  : ""
                              }
                            >
                              {new Date(followUp.dueDate).toLocaleDateString()}
                            </span>
                            {isOverdue(followUp.dueDate, followUp.status) && (
                              <Badge className="bg-red-100 text-red-700 text-xs ml-2">Overdue</Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <User className="w-3 h-3 text-gray-400" />
                            {followUp.assignedTo}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(followUp.status)}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="w-8 h-8">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleEdit(followUp)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDelete(followUp)}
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
              <DialogTitle>Add New Follow-up</DialogTitle>
              <DialogDescription>Create a new follow-up action item</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleCreate)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  {...register("title", { required: "Title is required" })}
                  placeholder="e.g., Schedule site visit with water department"
                />
                {errors.title && (
                  <p className="text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  {...register("description", { required: "Description is required" })}
                  placeholder="Describe the follow-up action..."
                  rows={3}
                />
                {errors.description && (
                  <p className="text-sm text-red-600">{errors.description.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="relatedMeeting">Related Meeting</Label>
                  <Input
                    id="relatedMeeting"
                    {...register("relatedMeeting")}
                    placeholder="e.g., Meeting with Ram Bahadur - Jan 20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="relatedCitizen">Related Citizen *</Label>
                  <Input
                    id="relatedCitizen"
                    {...register("relatedCitizen", { required: "Related citizen is required" })}
                    placeholder="e.g., Ram Bahadur"
                  />
                  {errors.relatedCitizen && (
                    <p className="text-sm text-red-600">{errors.relatedCitizen.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority *</Label>
                  <Select
                    value={watch("priority")}
                    onValueChange={(value: "high" | "medium" | "low") => setValue("priority", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date *</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    {...register("dueDate", { required: "Due date is required" })}
                  />
                  {errors.dueDate && (
                    <p className="text-sm text-red-600">{errors.dueDate.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={watch("status")}
                    onValueChange={(value: "pending" | "in-progress" | "completed" | "cancelled") =>
                      setValue("status", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="assignedTo">Assigned To *</Label>
                <Input
                  id="assignedTo"
                  {...register("assignedTo", { required: "Assigned to is required" })}
                  placeholder="e.g., Sita Sharma"
                />
                {errors.assignedTo && (
                  <p className="text-sm text-red-600">{errors.assignedTo.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  {...register("notes")}
                  placeholder="Additional notes about this follow-up..."
                  rows={3}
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
                  Create Follow-up
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Follow-up</DialogTitle>
              <DialogDescription>Update the follow-up action details</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleUpdate)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-title">Title *</Label>
                <Input
                  id="edit-title"
                  {...register("title", { required: "Title is required" })}
                />
                {errors.title && (
                  <p className="text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-description">Description *</Label>
                <Textarea
                  id="edit-description"
                  {...register("description", { required: "Description is required" })}
                  rows={3}
                />
                {errors.description && (
                  <p className="text-sm text-red-600">{errors.description.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-relatedMeeting">Related Meeting</Label>
                  <Input id="edit-relatedMeeting" {...register("relatedMeeting")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-relatedCitizen">Related Citizen *</Label>
                  <Input
                    id="edit-relatedCitizen"
                    {...register("relatedCitizen", { required: "Related citizen is required" })}
                  />
                  {errors.relatedCitizen && (
                    <p className="text-sm text-red-600">{errors.relatedCitizen.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-priority">Priority *</Label>
                  <Select
                    value={watch("priority")}
                    onValueChange={(value: "high" | "medium" | "low") => setValue("priority", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-dueDate">Due Date *</Label>
                  <Input
                    id="edit-dueDate"
                    type="date"
                    {...register("dueDate", { required: "Due date is required" })}
                  />
                  {errors.dueDate && (
                    <p className="text-sm text-red-600">{errors.dueDate.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select
                    value={watch("status")}
                    onValueChange={(value: "pending" | "in-progress" | "completed" | "cancelled") =>
                      setValue("status", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-assignedTo">Assigned To *</Label>
                <Input
                  id="edit-assignedTo"
                  {...register("assignedTo", { required: "Assigned to is required" })}
                />
                {errors.assignedTo && (
                  <p className="text-sm text-red-600">{errors.assignedTo.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-notes">Notes</Label>
                <Textarea id="edit-notes" {...register("notes")} rows={3} />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEditDialogOpen(false)
                    setSelectedFollowUp(null)
                    reset()
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                  Update Follow-up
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
                This action cannot be undone. This will permanently delete the follow-up action{" "}
                <strong>{selectedFollowUp?.title}</strong>.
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

