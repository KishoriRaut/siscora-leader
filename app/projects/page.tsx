"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Building2,
  Calendar,
  DollarSign,
  Users,
  MapPin,
  Filter,
  MoreHorizontal,
  CheckCircle,
  Clock,
  AlertCircle,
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
import { Progress } from "@/components/ui/progress"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useForm } from "react-hook-form"

interface Project {
  id: string
  name: string
  description: string
  category: string
  location: string
  startDate: string
  endDate: string
  budget: number
  spent: number
  progress: number
  status: "planning" | "in-progress" | "on-hold" | "completed" | "cancelled"
  assignedTo: string
  notes: string
}

const initialProjects: Project[] = [
  {
    id: "1",
    name: "Road Construction - Ward 5",
    description: "Construction of new road connecting Ward 5 to main highway",
    category: "Infrastructure",
    location: "Ward 5, Kathmandu",
    startDate: "2024-01-15",
    endDate: "2024-06-30",
    budget: 5000000,
    spent: 4250000,
    progress: 85,
    status: "in-progress",
    assignedTo: "Hari Prasad",
    notes: "On schedule, minor delays due to weather",
  },
  {
    id: "2",
    name: "Water Supply System",
    description: "Installation of new water supply system for Ward 3 and 4",
    category: "Infrastructure",
    location: "Ward 3 & 4, Kathmandu",
    startDate: "2024-02-01",
    endDate: "2024-08-31",
    budget: 4500000,
    spent: 3240000,
    progress: 72,
    status: "in-progress",
    assignedTo: "Sita Sharma",
    notes: "Procurement in progress",
  },
  {
    id: "3",
    name: "School Renovation",
    description: "Renovation of primary school building in Ward 2",
    category: "Education",
    location: "Ward 2, Kathmandu",
    startDate: "2024-01-10",
    endDate: "2024-04-30",
    budget: 4000000,
    spent: 3800000,
    progress: 95,
    status: "in-progress",
    assignedTo: "Gita Thapa",
    notes: "Near completion, final inspection pending",
  },
  {
    id: "4",
    name: "Health Center Construction",
    description: "New health center building for Ward 6",
    category: "Healthcare",
    location: "Ward 6, Kathmandu",
    startDate: "2024-03-01",
    endDate: "2024-12-31",
    budget: 4000000,
    spent: 2400000,
    progress: 60,
    status: "in-progress",
    assignedTo: "Hari Prasad",
    notes: "Foundation completed, structural work in progress",
  },
  {
    id: "5",
    name: "Community Hall",
    description: "Construction of community hall for public gatherings",
    category: "Community",
    location: "Ward 1, Kathmandu",
    startDate: "2024-04-01",
    endDate: "2024-10-31",
    budget: 4000000,
    spent: 1800000,
    progress: 45,
    status: "in-progress",
    assignedTo: "Sita Sharma",
    notes: "Design approved, construction started",
  },
  {
    id: "6",
    name: "Solar Street Lights",
    description: "Installation of solar-powered street lights across Ward 7",
    category: "Infrastructure",
    location: "Ward 7, Kathmandu",
    startDate: "2024-05-01",
    endDate: "2024-07-31",
    budget: 2000000,
    spent: 0,
    progress: 0,
    status: "planning",
    assignedTo: "Gita Thapa",
    notes: "Awaiting approval from municipality",
  },
]

const categories = [
  "Infrastructure",
  "Education",
  "Healthcare",
  "Community",
  "Agriculture",
  "Environment",
  "Other",
]

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<Project>({
    defaultValues: {
      name: "",
      description: "",
      category: "",
      location: "",
      startDate: "",
      endDate: "",
      budget: 0,
      spent: 0,
      progress: 0,
      status: "planning",
      assignedTo: "",
      notes: "",
    },
  })

  // Filter projects
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.category.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || project.status === statusFilter
    const matchesCategory = categoryFilter === "all" || project.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  // Calculate progress from spent/budget
  const calculateProgress = (spent: number, budget: number) => {
    if (budget === 0) return 0
    return Math.min(Math.round((spent / budget) * 100), 100)
  }

  // Create new project
  const handleCreate = (data: Project) => {
    const newProject: Project = {
      ...data,
      id: Date.now().toString(),
      progress: calculateProgress(data.spent, data.budget),
    }
    setProjects([...projects, newProject])
    setIsCreateDialogOpen(false)
    reset()
  }

  // Edit project
  const handleEdit = (project: Project) => {
    setSelectedProject(project)
    setValue("name", project.name)
    setValue("description", project.description)
    setValue("category", project.category)
    setValue("location", project.location)
    setValue("startDate", project.startDate)
    setValue("endDate", project.endDate)
    setValue("budget", project.budget)
    setValue("spent", project.spent)
    setValue("progress", project.progress)
    setValue("status", project.status)
    setValue("assignedTo", project.assignedTo)
    setValue("notes", project.notes)
    setIsEditDialogOpen(true)
  }

  const handleUpdate = (data: Project) => {
    if (selectedProject) {
      const updatedProject: Project = {
        ...data,
        id: selectedProject.id,
        progress: calculateProgress(data.spent, data.budget),
      }
      setProjects(
        projects.map((p) => (p.id === selectedProject.id ? updatedProject : p))
      )
      setIsEditDialogOpen(false)
      setSelectedProject(null)
      reset()
    }
  }

  // Delete project
  const handleDelete = (project: Project) => {
    setSelectedProject(project)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (selectedProject) {
      setProjects(projects.filter((p) => p.id !== selectedProject.id))
      setIsDeleteDialogOpen(false)
      setSelectedProject(null)
    }
  }

  const openCreateDialog = () => {
    reset({
      name: "",
      description: "",
      category: "",
      location: "",
      startDate: "",
      endDate: "",
      budget: 0,
      spent: 0,
      progress: 0,
      status: "planning",
      assignedTo: "",
      notes: "",
    })
    setIsCreateDialogOpen(true)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-700">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
      case "planning":
        return <Badge className="bg-yellow-100 text-yellow-700">Planning</Badge>
      case "on-hold":
        return <Badge className="bg-orange-100 text-orange-700">On Hold</Badge>
      case "cancelled":
        return <Badge className="bg-gray-100 text-gray-700">Cancelled</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 100000).toFixed(1)}L`
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Projects</h1>
            <p className="text-gray-600 mt-1">Manage development projects and initiatives</p>
          </div>
          <Button onClick={openCreateDialog} className="bg-purple-600 hover:bg-purple-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Project
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6">
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Projects</p>
                  <p className="text-2xl font-semibold text-gray-900">{projects.length}</p>
                </div>
                <Building2 className="w-8 h-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">In Progress</p>
                  <p className="text-2xl font-semibold text-blue-600">
                    {projects.filter((p) => p.status === "in-progress").length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-semibold text-green-600">
                    {projects.filter((p) => p.status === "completed").length}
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
                  <p className="text-sm text-gray-600">Total Budget</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {formatCurrency(projects.reduce((sum, p) => sum + p.budget, 0))}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-gray-400" />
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
                  placeholder="Search by name, description, location, or category..."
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
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="text-sm text-gray-600 whitespace-nowrap">
                {filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Projects Table */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Project List</CardTitle>
            <CardDescription>View and manage all development projects</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-medium text-gray-700">Project Name</TableHead>
                    <TableHead className="font-medium text-gray-700">Category</TableHead>
                    <TableHead className="font-medium text-gray-700">Location</TableHead>
                    <TableHead className="font-medium text-gray-700">Progress</TableHead>
                    <TableHead className="font-medium text-gray-700">Budget</TableHead>
                    <TableHead className="font-medium text-gray-700">Status</TableHead>
                    <TableHead className="font-medium text-gray-700">Assigned To</TableHead>
                    <TableHead className="font-medium text-gray-700 w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProjects.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-12 text-gray-500">
                        No projects found. Click "Add Project" to create one.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredProjects.map((project) => (
                      <TableRow key={project.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium">{project.name}</div>
                            <div className="text-xs text-gray-500 line-clamp-1">
                              {project.description}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{project.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <MapPin className="w-3 h-3 text-gray-400" />
                            {project.location}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1 min-w-[100px]">
                            <div className="flex items-center justify-between text-sm">
                              <span>{project.progress}%</span>
                            </div>
                            <Progress value={project.progress} className="h-2" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1 text-sm">
                            <div className="font-medium">{formatCurrency(project.budget)}</div>
                            <div className="text-xs text-gray-500">
                              Spent: {formatCurrency(project.spent)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(project.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <Users className="w-3 h-3 text-gray-400" />
                            {project.assignedTo}
                          </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="w-8 h-8">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleEdit(project)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDelete(project)}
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
              <DialogTitle>Add New Project</DialogTitle>
              <DialogDescription>Create a new development project</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleCreate)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Project Name *</Label>
                <Input
                  id="name"
                  {...register("name", { required: "Project name is required" })}
                  placeholder="e.g., Road Construction - Ward 5"
                />
                {errors.name && (
                  <p className="text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  {...register("description", { required: "Description is required" })}
                  placeholder="Describe the project..."
                  rows={3}
                />
                {errors.description && (
                  <p className="text-sm text-red-600">{errors.description.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={watch("category")}
                    onValueChange={(value) => setValue("category", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.category && (
                    <p className="text-sm text-red-600">{errors.category.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    {...register("location", { required: "Location is required" })}
                    placeholder="e.g., Ward 5, Kathmandu"
                  />
                  {errors.location && (
                    <p className="text-sm text-red-600">{errors.location.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date *</Label>
                  <Input
                    id="startDate"
                    type="date"
                    {...register("startDate", { required: "Start date is required" })}
                  />
                  {errors.startDate && (
                    <p className="text-sm text-red-600">{errors.startDate.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date *</Label>
                  <Input
                    id="endDate"
                    type="date"
                    {...register("endDate", { required: "End date is required" })}
                  />
                  {errors.endDate && (
                    <p className="text-sm text-red-600">{errors.endDate.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget (₹) *</Label>
                  <Input
                    id="budget"
                    type="number"
                    {...register("budget", {
                      required: "Budget is required",
                      min: { value: 0, message: "Budget must be positive" },
                    })}
                    placeholder="5000000"
                  />
                  {errors.budget && (
                    <p className="text-sm text-red-600">{errors.budget.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="spent">Spent (₹)</Label>
                  <Input
                    id="spent"
                    type="number"
                    {...register("spent", {
                      min: { value: 0, message: "Spent must be positive" },
                    })}
                    placeholder="0"
                  />
                  {errors.spent && (
                    <p className="text-sm text-red-600">{errors.spent.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={watch("status")}
                    onValueChange={(value: "planning" | "in-progress" | "on-hold" | "completed" | "cancelled") =>
                      setValue("status", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="planning">Planning</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="on-hold">On Hold</SelectItem>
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
                  placeholder="e.g., Hari Prasad"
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
                  placeholder="Additional notes about the project..."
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
                  Create Project
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Project</DialogTitle>
              <DialogDescription>Update the project details</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleUpdate)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Project Name *</Label>
                <Input
                  id="edit-name"
                  {...register("name", { required: "Project name is required" })}
                />
                {errors.name && (
                  <p className="text-sm text-red-600">{errors.name.message}</p>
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
                  <Label htmlFor="edit-category">Category *</Label>
                  <Select
                    value={watch("category")}
                    onValueChange={(value) => setValue("category", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.category && (
                    <p className="text-sm text-red-600">{errors.category.message}</p>
                  )}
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
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-startDate">Start Date *</Label>
                  <Input
                    id="edit-startDate"
                    type="date"
                    {...register("startDate", { required: "Start date is required" })}
                  />
                  {errors.startDate && (
                    <p className="text-sm text-red-600">{errors.startDate.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-endDate">End Date *</Label>
                  <Input
                    id="edit-endDate"
                    type="date"
                    {...register("endDate", { required: "End date is required" })}
                  />
                  {errors.endDate && (
                    <p className="text-sm text-red-600">{errors.endDate.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-budget">Budget (₹) *</Label>
                  <Input
                    id="edit-budget"
                    type="number"
                    {...register("budget", {
                      required: "Budget is required",
                      min: { value: 0, message: "Budget must be positive" },
                    })}
                  />
                  {errors.budget && (
                    <p className="text-sm text-red-600">{errors.budget.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-spent">Spent (₹)</Label>
                  <Input
                    id="edit-spent"
                    type="number"
                    {...register("spent", {
                      min: { value: 0, message: "Spent must be positive" },
                    })}
                  />
                  {errors.spent && (
                    <p className="text-sm text-red-600">{errors.spent.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select
                    value={watch("status")}
                    onValueChange={(value: "planning" | "in-progress" | "on-hold" | "completed" | "cancelled") =>
                      setValue("status", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="planning">Planning</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="on-hold">On Hold</SelectItem>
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
                    setSelectedProject(null)
                    reset()
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                  Update Project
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
                This action cannot be undone. This will permanently delete the project{" "}
                <strong>{selectedProject?.name}</strong> and all associated data.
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

