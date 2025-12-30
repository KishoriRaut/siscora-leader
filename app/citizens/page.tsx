"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  Edit,
  Trash2,
  User,
  Phone,
  Mail,
  MapPin,
  Filter,
  MoreHorizontal,
  Calendar,
  FileText,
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

interface Citizen {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  ward: string
  district: string
  dateOfBirth: string
  gender: "male" | "female" | "other"
  occupation: string
  notes: string
  status: "active" | "inactive"
  registrationDate: string
}

const initialCitizens: Citizen[] = [
  {
    id: "1",
    firstName: "Ram",
    lastName: "Bahadur",
    email: "ram.bahadur@email.com",
    phone: "+977-9841234567",
    address: "Thamel, Kathmandu",
    ward: "Ward 1",
    district: "Kathmandu",
    dateOfBirth: "1985-05-15",
    gender: "male",
    occupation: "Business Owner",
    notes: "Regular participant in community meetings",
    status: "active",
    registrationDate: "2024-01-15",
  },
  {
    id: "2",
    firstName: "Laxmi",
    lastName: "Devi",
    email: "laxmi.devi@email.com",
    phone: "+977-9842345678",
    address: "Durbar Marg, Kathmandu",
    ward: "Ward 2",
    district: "Kathmandu",
    dateOfBirth: "1990-08-22",
    gender: "female",
    occupation: "Teacher",
    notes: "Active in education initiatives",
    status: "active",
    registrationDate: "2024-02-10",
  },
  {
    id: "3",
    firstName: "Krishna",
    lastName: "Shrestha",
    email: "krishna.shrestha@email.com",
    phone: "+977-9843456789",
    address: "New Road, Kathmandu",
    ward: "Ward 3",
    district: "Kathmandu",
    dateOfBirth: "1978-12-05",
    gender: "male",
    occupation: "Engineer",
    notes: "Technical advisor for infrastructure projects",
    status: "active",
    registrationDate: "2024-01-20",
  },
  {
    id: "4",
    firstName: "Gita",
    lastName: "Tamang",
    email: "gita.tamang@email.com",
    phone: "+977-9844567890",
    address: "Baneshwor, Kathmandu",
    ward: "Ward 4",
    district: "Kathmandu",
    dateOfBirth: "1992-03-18",
    gender: "female",
    occupation: "Nurse",
    notes: "Healthcare volunteer",
    status: "active",
    registrationDate: "2024-03-05",
  },
  {
    id: "5",
    firstName: "Bishnu",
    lastName: "Rai",
    email: "bishnu.rai@email.com",
    phone: "+977-9845678901",
    address: "Kalimati, Kathmandu",
    ward: "Ward 5",
    district: "Kathmandu",
    dateOfBirth: "1988-07-30",
    gender: "male",
    occupation: "Farmer",
    notes: "Agricultural community leader",
    status: "active",
    registrationDate: "2024-02-28",
  },
  {
    id: "6",
    firstName: "Sita",
    lastName: "Thapa",
    email: "sita.thapa@email.com",
    phone: "+977-9846789012",
    address: "Patan, Lalitpur",
    ward: "Ward 6",
    district: "Lalitpur",
    dateOfBirth: "1995-11-12",
    gender: "female",
    occupation: "Student",
    notes: "Youth representative",
    status: "active",
    registrationDate: "2024-03-15",
  },
]

const districts = [
  "Kathmandu",
  "Lalitpur",
  "Bhaktapur",
  "Pokhara",
  "Chitwan",
  "Biratnagar",
  "Butwal",
  "Dharan",
  "Hetauda",
  "Janakpur",
]

const wards = [
  "Ward 1",
  "Ward 2",
  "Ward 3",
  "Ward 4",
  "Ward 5",
  "Ward 6",
  "Ward 7",
  "Ward 8",
  "Ward 9",
  "Ward 10",
]

export default function CitizensPage() {
  const [citizens, setCitizens] = useState<Citizen[]>(initialCitizens)
  const [searchQuery, setSearchQuery] = useState("")
  const [districtFilter, setDistrictFilter] = useState<string>("all")
  const [wardFilter, setWardFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedCitizen, setSelectedCitizen] = useState<Citizen | null>(null)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<Citizen>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      ward: "",
      district: "",
      dateOfBirth: "",
      gender: "male",
      occupation: "",
      notes: "",
      status: "active",
      registrationDate: new Date().toISOString().split("T")[0],
    },
  })

  // Filter citizens
  const filteredCitizens = citizens.filter((citizen) => {
    const fullName = `${citizen.firstName} ${citizen.lastName}`.toLowerCase()
    const matchesSearch =
      fullName.includes(searchQuery.toLowerCase()) ||
      citizen.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      citizen.phone.includes(searchQuery) ||
      citizen.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      citizen.occupation.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDistrict = districtFilter === "all" || citizen.district === districtFilter
    const matchesWard = wardFilter === "all" || citizen.ward === wardFilter
    const matchesStatus = statusFilter === "all" || citizen.status === statusFilter

    return matchesSearch && matchesDistrict && matchesWard && matchesStatus
  })

  // Create new citizen
  const handleCreate = (data: Citizen) => {
    const newCitizen: Citizen = {
      ...data,
      id: Date.now().toString(),
      registrationDate: new Date().toISOString().split("T")[0],
    }
    setCitizens([...citizens, newCitizen])
    setIsCreateDialogOpen(false)
    reset()
  }

  // Edit citizen
  const handleEdit = (citizen: Citizen) => {
    setSelectedCitizen(citizen)
    setValue("firstName", citizen.firstName)
    setValue("lastName", citizen.lastName)
    setValue("email", citizen.email)
    setValue("phone", citizen.phone)
    setValue("address", citizen.address)
    setValue("ward", citizen.ward)
    setValue("district", citizen.district)
    setValue("dateOfBirth", citizen.dateOfBirth)
    setValue("gender", citizen.gender)
    setValue("occupation", citizen.occupation)
    setValue("notes", citizen.notes)
    setValue("status", citizen.status)
    setIsEditDialogOpen(true)
  }

  const handleUpdate = (data: Citizen) => {
    if (selectedCitizen) {
      setCitizens(
        citizens.map((c) =>
          c.id === selectedCitizen.id
            ? { ...data, id: selectedCitizen.id, registrationDate: selectedCitizen.registrationDate }
            : c
        )
      )
      setIsEditDialogOpen(false)
      setSelectedCitizen(null)
      reset()
    }
  }

  // Delete citizen
  const handleDelete = (citizen: Citizen) => {
    setSelectedCitizen(citizen)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (selectedCitizen) {
      setCitizens(citizens.filter((c) => c.id !== selectedCitizen.id))
      setIsDeleteDialogOpen(false)
      setSelectedCitizen(null)
    }
  }

  const openCreateDialog = () => {
    reset({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      ward: "",
      district: "",
      dateOfBirth: "",
      gender: "male",
      occupation: "",
      notes: "",
      status: "active",
      registrationDate: new Date().toISOString().split("T")[0],
    })
    setIsCreateDialogOpen(true)
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Citizen Management</h1>
            <p className="text-gray-600 mt-1">Manage citizen records and information</p>
          </div>
          <Button onClick={openCreateDialog} className="bg-purple-600 hover:bg-purple-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Citizen
          </Button>
        </div>

        {/* Filters */}
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="relative flex-1 min-w-[300px]">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search by name, email, phone, address, or occupation..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={districtFilter} onValueChange={setDistrictFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Districts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Districts</SelectItem>
                  {districts.map((district) => (
                    <SelectItem key={district} value={district}>
                      {district}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={wardFilter} onValueChange={setWardFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="All Wards" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Wards</SelectItem>
                  {wards.map((ward) => (
                    <SelectItem key={ward} value={ward}>
                      {ward}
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
                {filteredCitizens.length} citizen{filteredCitizens.length !== 1 ? "s" : ""}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Citizens Table */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Citizen List</CardTitle>
            <CardDescription>View and manage all registered citizens</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-medium text-gray-700">Name</TableHead>
                    <TableHead className="font-medium text-gray-700">Contact</TableHead>
                    <TableHead className="font-medium text-gray-700">Location</TableHead>
                    <TableHead className="font-medium text-gray-700">Occupation</TableHead>
                    <TableHead className="font-medium text-gray-700">Gender</TableHead>
                    <TableHead className="font-medium text-gray-700">Status</TableHead>
                    <TableHead className="font-medium text-gray-700">Registered</TableHead>
                    <TableHead className="font-medium text-gray-700 w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCitizens.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-12 text-gray-500">
                        No citizens found. Click "Add Citizen" to create one.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredCitizens.map((citizen) => (
                      <TableRow key={citizen.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                              <User className="w-4 h-4 text-purple-600" />
                            </div>
                            <div>
                              <div className="font-medium">
                                {citizen.firstName} {citizen.lastName}
                              </div>
                              <div className="text-xs text-gray-500">{citizen.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Phone className="w-3 h-3 text-gray-400" />
                              {citizen.phone}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Mail className="w-3 h-3 text-gray-400" />
                              {citizen.email}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <MapPin className="w-3 h-3 text-gray-400" />
                              {citizen.ward}
                            </div>
                            <div className="text-xs text-gray-500">{citizen.district}</div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{citizen.occupation}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700 capitalize">
                            {citizen.gender}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={
                              citizen.status === "active"
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-700"
                            }
                          >
                            {citizen.status === "active" ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <Calendar className="w-3 h-3 text-gray-400" />
                            {new Date(citizen.registrationDate).toLocaleDateString()}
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
                              <DropdownMenuItem onClick={() => handleEdit(citizen)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDelete(citizen)}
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
              <DialogTitle>Add New Citizen</DialogTitle>
              <DialogDescription>Enter the details for the new citizen</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleCreate)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    {...register("firstName", { required: "First name is required" })}
                    placeholder="e.g., Ram"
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
                    placeholder="e.g., Bahadur"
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
                    placeholder="e.g., ram.bahadur@email.com"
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

              <div className="space-y-2">
                <Label htmlFor="address">Address *</Label>
                <Input
                  id="address"
                  {...register("address", { required: "Address is required" })}
                  placeholder="e.g., Thamel, Kathmandu"
                />
                {errors.address && (
                  <p className="text-sm text-red-600">{errors.address.message}</p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ward">Ward *</Label>
                  <Select
                    value={watch("ward")}
                    onValueChange={(value) => setValue("ward", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select ward" />
                    </SelectTrigger>
                    <SelectContent>
                      {wards.map((ward) => (
                        <SelectItem key={ward} value={ward}>
                          {ward}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.ward && (
                    <p className="text-sm text-red-600">{errors.ward.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="district">District *</Label>
                  <Select
                    value={watch("district")}
                    onValueChange={(value) => setValue("district", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select district" />
                    </SelectTrigger>
                    <SelectContent>
                      {districts.map((district) => (
                        <SelectItem key={district} value={district}>
                          {district}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.district && (
                    <p className="text-sm text-red-600">{errors.district.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    {...register("dateOfBirth", { required: "Date of birth is required" })}
                  />
                  {errors.dateOfBirth && (
                    <p className="text-sm text-red-600">{errors.dateOfBirth.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender *</Label>
                  <Select
                    value={watch("gender")}
                    onValueChange={(value: "male" | "female" | "other") => setValue("gender", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="occupation">Occupation *</Label>
                  <Input
                    id="occupation"
                    {...register("occupation", { required: "Occupation is required" })}
                    placeholder="e.g., Business Owner"
                  />
                  {errors.occupation && (
                    <p className="text-sm text-red-600">{errors.occupation.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  {...register("notes")}
                  placeholder="Additional notes about the citizen..."
                  rows={3}
                />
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
                  Create Citizen
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Citizen</DialogTitle>
              <DialogDescription>Update the citizen details</DialogDescription>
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

              <div className="space-y-2">
                <Label htmlFor="edit-address">Address *</Label>
                <Input
                  id="edit-address"
                  {...register("address", { required: "Address is required" })}
                />
                {errors.address && (
                  <p className="text-sm text-red-600">{errors.address.message}</p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-ward">Ward *</Label>
                  <Select
                    value={watch("ward")}
                    onValueChange={(value) => setValue("ward", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select ward" />
                    </SelectTrigger>
                    <SelectContent>
                      {wards.map((ward) => (
                        <SelectItem key={ward} value={ward}>
                          {ward}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.ward && (
                    <p className="text-sm text-red-600">{errors.ward.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-district">District *</Label>
                  <Select
                    value={watch("district")}
                    onValueChange={(value) => setValue("district", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select district" />
                    </SelectTrigger>
                    <SelectContent>
                      {districts.map((district) => (
                        <SelectItem key={district} value={district}>
                          {district}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.district && (
                    <p className="text-sm text-red-600">{errors.district.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="edit-dateOfBirth"
                    type="date"
                    {...register("dateOfBirth", { required: "Date of birth is required" })}
                  />
                  {errors.dateOfBirth && (
                    <p className="text-sm text-red-600">{errors.dateOfBirth.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-gender">Gender *</Label>
                  <Select
                    value={watch("gender")}
                    onValueChange={(value: "male" | "female" | "other") => setValue("gender", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-occupation">Occupation *</Label>
                  <Input
                    id="edit-occupation"
                    {...register("occupation", { required: "Occupation is required" })}
                  />
                  {errors.occupation && (
                    <p className="text-sm text-red-600">{errors.occupation.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-notes">Notes</Label>
                <Textarea
                  id="edit-notes"
                  {...register("notes")}
                  rows={3}
                />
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

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEditDialogOpen(false)
                    setSelectedCitizen(null)
                    reset()
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                  Update Citizen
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
                This action cannot be undone. This will permanently delete the citizen record for{" "}
                <strong>
                  {selectedCitizen?.firstName} {selectedCitizen?.lastName}
                </strong>{" "}
                and all associated data.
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

