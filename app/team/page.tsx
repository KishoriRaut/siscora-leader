"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  Edit,
  Trash2,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  MoreHorizontal,
  CheckCircle,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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

interface TeamMember {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: string
  department: string
  address: string
  joinDate: string
  status: "active" | "inactive"
  activeCases: number
  activeProjects: number
  notes: string
}

const initialTeamMembers: TeamMember[] = [
  {
    id: "1",
    firstName: "Sita",
    lastName: "Sharma",
    email: "sita.sharma@leader.com",
    phone: "+977-9841234567",
    role: "Case Manager",
    department: "Citizen Services",
    address: "Kathmandu",
    joinDate: "2023-01-15",
    status: "active",
    activeCases: 45,
    activeProjects: 2,
    notes: "Experienced in handling citizen complaints",
  },
  {
    id: "2",
    firstName: "Hari",
    lastName: "Prasad",
    email: "hari.prasad@leader.com",
    phone: "+977-9842345678",
    role: "Project Coordinator",
    department: "Projects",
    address: "Kathmandu",
    joinDate: "2023-02-10",
    status: "active",
    activeCases: 38,
    activeProjects: 3,
    notes: "Specializes in infrastructure projects",
  },
  {
    id: "3",
    firstName: "Gita",
    lastName: "Thapa",
    email: "gita.thapa@leader.com",
    phone: "+977-9843456789",
    role: "Administrator",
    department: "Administration",
    address: "Kathmandu",
    joinDate: "2023-03-05",
    status: "active",
    activeCases: 22,
    activeProjects: 1,
    notes: "Handles administrative tasks and documentation",
  },
  {
    id: "4",
    firstName: "Krishna",
    lastName: "Rai",
    email: "krishna.rai@leader.com",
    phone: "+977-9844567890",
    role: "Field Officer",
    department: "Field Operations",
    address: "Lalitpur",
    joinDate: "2023-04-20",
    status: "active",
    activeCases: 28,
    activeProjects: 2,
    notes: "Field visits and on-ground coordination",
  },
]

const roles = [
  "Case Manager",
  "Project Coordinator",
  "Administrator",
  "Field Officer",
  "Assistant",
  "Volunteer",
]

const departments = [
  "Citizen Services",
  "Projects",
  "Administration",
  "Field Operations",
  "Communications",
  "Other",
]

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers)
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<TeamMember>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      role: "",
      department: "",
      address: "",
      joinDate: new Date().toISOString().split("T")[0],
      status: "active",
      activeCases: 0,
      activeProjects: 0,
      notes: "",
    },
  })

  // Filter team members
  const filteredMembers = teamMembers.filter((member) => {
    const fullName = `${member.firstName} ${member.lastName}`.toLowerCase()
    const matchesSearch =
      fullName.includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.department.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesRole = roleFilter === "all" || member.role === roleFilter
    const matchesStatus = statusFilter === "all" || member.status === statusFilter

    return matchesSearch && matchesRole && matchesStatus
  })

  // Create new team member
  const handleCreate = (data: TeamMember) => {
    const newMember: TeamMember = {
      ...data,
      id: Date.now().toString(),
    }
    setTeamMembers([...teamMembers, newMember])
    setIsCreateDialogOpen(false)
    reset()
  }

  // Edit team member
  const handleEdit = (member: TeamMember) => {
    setSelectedMember(member)
    setValue("firstName", member.firstName)
    setValue("lastName", member.lastName)
    setValue("email", member.email)
    setValue("phone", member.phone)
    setValue("role", member.role)
    setValue("department", member.department)
    setValue("address", member.address)
    setValue("joinDate", member.joinDate)
    setValue("status", member.status)
    setValue("activeCases", member.activeCases)
    setValue("activeProjects", member.activeProjects)
    setValue("notes", member.notes)
    setIsEditDialogOpen(true)
  }

  const handleUpdate = (data: TeamMember) => {
    if (selectedMember) {
      setTeamMembers(
        teamMembers.map((m) =>
          m.id === selectedMember.id ? { ...data, id: selectedMember.id } : m
        )
      )
      setIsEditDialogOpen(false)
      setSelectedMember(null)
      reset()
    }
  }

  // Delete team member
  const handleDelete = (member: TeamMember) => {
    setSelectedMember(member)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (selectedMember) {
      setTeamMembers(teamMembers.filter((m) => m.id !== selectedMember.id))
      setIsDeleteDialogOpen(false)
      setSelectedMember(null)
    }
  }

  const openCreateDialog = () => {
    reset({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      role: "",
      department: "",
      address: "",
      joinDate: new Date().toISOString().split("T")[0],
      status: "active",
      activeCases: 0,
      activeProjects: 0,
      notes: "",
    })
    setIsCreateDialogOpen(true)
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Team Management</h1>
            <p className="text-gray-600 mt-1">Manage your team members and staff</p>
          </div>
          <Button onClick={openCreateDialog} className="bg-purple-600 hover:bg-purple-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Team Member
            </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6">
              <Card className="border-gray-200">
                <CardContent className="p-6">
              <div className="flex items-center justify-between">
                    <div>
                  <p className="text-sm text-gray-600">Total Members</p>
                  <p className="text-2xl font-semibold text-gray-900">{teamMembers.length}</p>
                    </div>
                <User className="w-8 h-8 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
              <div className="flex items-center justify-between">
                    <div>
                  <p className="text-sm text-gray-600">Active</p>
                  <p className="text-2xl font-semibold text-green-600">
                    {teamMembers.filter((m) => m.status === "active").length}
                  </p>
                      </div>
                <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
              <div className="flex items-center justify-between">
                    <div>
                  <p className="text-sm text-gray-600">Total Cases</p>
                  <p className="text-2xl font-semibold text-blue-600">
                    {teamMembers.reduce((sum, m) => sum + m.activeCases, 0)}
                  </p>
                      </div>
                <Briefcase className="w-8 h-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
              <div className="flex items-center justify-between">
                    <div>
                  <p className="text-sm text-gray-600">Total Projects</p>
                  <p className="text-2xl font-semibold text-purple-600">
                    {teamMembers.reduce((sum, m) => sum + m.activeProjects, 0)}
                  </p>
                    </div>
                <Briefcase className="w-8 h-8 text-purple-400" />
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
                  placeholder="Search by name, email, role, or department..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Roles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  {roles.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <div className="text-sm text-gray-600 whitespace-nowrap">
                {filteredMembers.length} member{filteredMembers.length !== 1 ? "s" : ""}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team Members Table */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
            <CardDescription>View and manage all team members and staff</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-medium text-gray-700">Member</TableHead>
                    <TableHead className="font-medium text-gray-700">Contact</TableHead>
                    <TableHead className="font-medium text-gray-700">Role</TableHead>
                    <TableHead className="font-medium text-gray-700">Department</TableHead>
                    <TableHead className="font-medium text-gray-700">Active Cases</TableHead>
                    <TableHead className="font-medium text-gray-700">Active Projects</TableHead>
                    <TableHead className="font-medium text-gray-700">Status</TableHead>
                    <TableHead className="font-medium text-gray-700 w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMembers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-12 text-gray-500">
                        No team members found. Click "Add Team Member" to create one.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredMembers.map((member) => (
                      <TableRow key={member.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src="/placeholder.svg" />
                            <AvatarFallback>
                                {member.firstName[0]}
                                {member.lastName[0]}
                            </AvatarFallback>
                          </Avatar>
                            <div>
                              <div className="font-medium">
                                {member.firstName} {member.lastName}
                              </div>
                              <div className="text-xs text-gray-500">
                                Joined {new Date(member.joinDate).toLocaleDateString()}
                              </div>
                        </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Mail className="w-3 h-3 text-gray-400" />
                              {member.email}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Phone className="w-3 h-3 text-gray-400" />
                              {member.phone}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                            {member.role}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{member.department}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Briefcase className="w-3 h-3 text-gray-400" />
                            {member.activeCases}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Briefcase className="w-3 h-3 text-gray-400" />
                            {member.activeProjects}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={
                              member.status === "active"
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-700"
                            }
                          >
                            {member.status === "active" ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="w-8 h-8">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleEdit(member)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDelete(member)}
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
              <DialogTitle>Add New Team Member</DialogTitle>
              <DialogDescription>Add a new member to your team</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleCreate)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    {...register("firstName", { required: "First name is required" })}
                    placeholder="e.g., Sita"
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-600">{errors.firstName.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    {...register("lastName", { required: "Last name is required" })}
                    placeholder="e.g., Sharma"
                  />
                  {errors.lastName && (
                    <p className="text-sm text-red-600">{errors.lastName.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    placeholder="e.g., sita.sharma@leader.com"
                  />
                  {errors.email && (
                    <p className="text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    {...register("phone", { required: "Phone is required" })}
                    placeholder="e.g., +977-9841234567"
                  />
                  {errors.phone && (
                    <p className="text-sm text-red-600">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="role">Role *</Label>
                  <Select
                    value={watch("role")}
                    onValueChange={(value) => setValue("role", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.role && (
                    <p className="text-sm text-red-600">{errors.role.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department *</Label>
                  <Select
                    value={watch("department")}
                    onValueChange={(value) => setValue("department", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.department && (
                    <p className="text-sm text-red-600">{errors.department.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    {...register("address")}
                    placeholder="e.g., Kathmandu"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="joinDate">Join Date *</Label>
                  <Input
                    id="joinDate"
                    type="date"
                    {...register("joinDate", { required: "Join date is required" })}
                  />
                  {errors.joinDate && (
                    <p className="text-sm text-red-600">{errors.joinDate.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={watch("status")}
                  onValueChange={(value: "active" | "inactive") => setValue("status", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  {...register("notes")}
                  placeholder="Additional notes about the team member..."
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
                  Add Team Member
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Team Member</DialogTitle>
              <DialogDescription>Update the team member details</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleUpdate)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-firstName">First Name *</Label>
                  <Input
                    id="edit-firstName"
                    {...register("firstName", { required: "First name is required" })}
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-600">{errors.firstName.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-lastName">Last Name *</Label>
                  <Input
                    id="edit-lastName"
                    {...register("lastName", { required: "Last name is required" })}
                  />
                  {errors.lastName && (
                    <p className="text-sm text-red-600">{errors.lastName.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-email">Email *</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-600">{errors.email.message}</p>
                  )}
                      </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-phone">Phone *</Label>
                  <Input
                    id="edit-phone"
                    {...register("phone", { required: "Phone is required" })}
                  />
                  {errors.phone && (
                    <p className="text-sm text-red-600">{errors.phone.message}</p>
                  )}
                      </div>
                    </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-role">Role *</Label>
                  <Select
                    value={watch("role")}
                    onValueChange={(value) => setValue("role", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.role && (
                    <p className="text-sm text-red-600">{errors.role.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-department">Department *</Label>
                  <Select
                    value={watch("department")}
                    onValueChange={(value) => setValue("department", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.department && (
                    <p className="text-sm text-red-600">{errors.department.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-address">Address</Label>
                  <Input id="edit-address" {...register("address")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-joinDate">Join Date *</Label>
                  <Input
                    id="edit-joinDate"
                    type="date"
                    {...register("joinDate", { required: "Join date is required" })}
                  />
                  {errors.joinDate && (
                    <p className="text-sm text-red-600">{errors.joinDate.message}</p>
                  )}
                      </div>
                    </div>

              <div className="space-y-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select
                  value={watch("status")}
                  onValueChange={(value: "active" | "inactive") => setValue("status", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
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
                    setSelectedMember(null)
                    reset()
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                  Update Team Member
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
                This action cannot be undone. This will permanently remove{" "}
                <strong>
                  {selectedMember?.firstName} {selectedMember?.lastName}
                </strong>{" "}
                from your team.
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
