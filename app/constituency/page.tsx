"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  Edit,
  Trash2,
  MapPin,
  Users,
  Filter,
  MoreHorizontal,
  X,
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

interface Constituency {
  id: string
  wardNumber: string
  areaName: string
  district: string
  population: number
  contactPerson: string
  contactPhone: string
  address: string
  description: string
  status: "active" | "inactive"
}

const initialConstituencies: Constituency[] = [
  {
    id: "1",
    wardNumber: "Ward 1",
    areaName: "Thamel",
    district: "Kathmandu",
    population: 12500,
    contactPerson: "Ram Shrestha",
    contactPhone: "+977-1-4412345",
    address: "Thamel, Kathmandu",
    description: "Tourist area with high foot traffic",
    status: "active",
  },
  {
    id: "2",
    wardNumber: "Ward 2",
    areaName: "Durbar Marg",
    district: "Kathmandu",
    population: 9800,
    contactPerson: "Sita Tamang",
    contactPhone: "+977-1-4423456",
    address: "Durbar Marg, Kathmandu",
    description: "Commercial and administrative area",
    status: "active",
  },
  {
    id: "3",
    wardNumber: "Ward 3",
    areaName: "New Road",
    district: "Kathmandu",
    population: 15200,
    contactPerson: "Hari Prasad",
    contactPhone: "+977-1-4434567",
    address: "New Road, Kathmandu",
    description: "Major shopping district",
    status: "active",
  },
  {
    id: "4",
    wardNumber: "Ward 4",
    areaName: "Baneshwor",
    district: "Kathmandu",
    population: 18900,
    contactPerson: "Gita Thapa",
    contactPhone: "+977-1-4445678",
    address: "Baneshwor, Kathmandu",
    description: "Residential and commercial mixed area",
    status: "active",
  },
  {
    id: "5",
    wardNumber: "Ward 5",
    areaName: "Kalimati",
    district: "Kathmandu",
    population: 11200,
    contactPerson: "Krishna Rai",
    contactPhone: "+977-1-4456789",
    address: "Kalimati, Kathmandu",
    description: "Agricultural and residential area",
    status: "active",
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

export default function ConstituencyPage() {
  const [constituencies, setConstituencies] = useState<Constituency[]>(initialConstituencies)
  const [searchQuery, setSearchQuery] = useState("")
  const [districtFilter, setDistrictFilter] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedConstituency, setSelectedConstituency] = useState<Constituency | null>(null)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<Constituency>({
    defaultValues: {
      wardNumber: "",
      areaName: "",
      district: "",
      population: 0,
      contactPerson: "",
      contactPhone: "",
      address: "",
      description: "",
      status: "active",
    },
  })

  // Filter constituencies
  const filteredConstituencies = constituencies.filter((constituency) => {
    const matchesSearch =
      constituency.wardNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      constituency.areaName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      constituency.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      constituency.contactPerson.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDistrict = districtFilter === "all" || constituency.district === districtFilter

    return matchesSearch && matchesDistrict
  })

  // Create new constituency
  const handleCreate = (data: Constituency) => {
    const newConstituency: Constituency = {
      ...data,
      id: Date.now().toString(),
    }
    setConstituencies([...constituencies, newConstituency])
    setIsCreateDialogOpen(false)
    reset()
  }

  // Edit constituency
  const handleEdit = (constituency: Constituency) => {
    setSelectedConstituency(constituency)
    setValue("wardNumber", constituency.wardNumber)
    setValue("areaName", constituency.areaName)
    setValue("district", constituency.district)
    setValue("population", constituency.population)
    setValue("contactPerson", constituency.contactPerson)
    setValue("contactPhone", constituency.contactPhone)
    setValue("address", constituency.address)
    setValue("description", constituency.description)
    setValue("status", constituency.status)
    setIsEditDialogOpen(true)
  }

  const handleUpdate = (data: Constituency) => {
    if (selectedConstituency) {
      setConstituencies(
        constituencies.map((c) =>
          c.id === selectedConstituency.id ? { ...data, id: selectedConstituency.id } : c
        )
      )
      setIsEditDialogOpen(false)
      setSelectedConstituency(null)
      reset()
    }
  }

  // Delete constituency
  const handleDelete = (constituency: Constituency) => {
    setSelectedConstituency(constituency)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (selectedConstituency) {
      setConstituencies(constituencies.filter((c) => c.id !== selectedConstituency.id))
      setIsDeleteDialogOpen(false)
      setSelectedConstituency(null)
    }
  }

  const openCreateDialog = () => {
    reset()
    setIsCreateDialogOpen(true)
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Constituency Management</h1>
            <p className="text-gray-600 mt-1">Manage constituency areas and ward information</p>
          </div>
          <Button onClick={openCreateDialog} className="bg-purple-600 hover:bg-purple-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Constituency
          </Button>
        </div>

        {/* Filters */}
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search by ward, area, district, or contact person..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={districtFilter} onValueChange={setDistrictFilter}>
                <SelectTrigger className="w-48">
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
              <div className="text-sm text-gray-600">
                {filteredConstituencies.length} constituency{filteredConstituencies.length !== 1 ? "ies" : ""}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Constituencies Table */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Constituency List</CardTitle>
            <CardDescription>View and manage all constituency areas</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-medium text-gray-700">Ward Number</TableHead>
                    <TableHead className="font-medium text-gray-700">Area Name</TableHead>
                    <TableHead className="font-medium text-gray-700">District</TableHead>
                    <TableHead className="font-medium text-gray-700">Population</TableHead>
                    <TableHead className="font-medium text-gray-700">Contact Person</TableHead>
                    <TableHead className="font-medium text-gray-700">Contact Phone</TableHead>
                    <TableHead className="font-medium text-gray-700">Status</TableHead>
                    <TableHead className="font-medium text-gray-700 w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredConstituencies.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-12 text-gray-500">
                        No constituencies found. Click "Add Constituency" to create one.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredConstituencies.map((constituency) => (
                      <TableRow key={constituency.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{constituency.wardNumber}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            {constituency.areaName}
                          </div>
                        </TableCell>
                        <TableCell>{constituency.district}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-gray-400" />
                            {constituency.population.toLocaleString()}
                          </div>
                        </TableCell>
                        <TableCell>{constituency.contactPerson}</TableCell>
                        <TableCell>{constituency.contactPhone}</TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={
                              constituency.status === "active"
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-700"
                            }
                          >
                            {constituency.status === "active" ? "Active" : "Inactive"}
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
                              <DropdownMenuItem onClick={() => handleEdit(constituency)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDelete(constituency)}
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
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Constituency</DialogTitle>
              <DialogDescription>Enter the details for the new constituency area</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleCreate)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="wardNumber">Ward Number *</Label>
                  <Input
                    id="wardNumber"
                    {...register("wardNumber", { required: "Ward number is required" })}
                    placeholder="e.g., Ward 1"
                  />
                  {errors.wardNumber && (
                    <p className="text-sm text-red-600">{errors.wardNumber.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="areaName">Area Name *</Label>
                  <Input
                    id="areaName"
                    {...register("areaName", { required: "Area name is required" })}
                    placeholder="e.g., Thamel"
                  />
                  {errors.areaName && (
                    <p className="text-sm text-red-600">{errors.areaName.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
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
                  <Label htmlFor="population">Population *</Label>
                  <Input
                    id="population"
                    type="number"
                    {...register("population", {
                      required: "Population is required",
                      min: { value: 1, message: "Population must be greater than 0" },
                    })}
                    placeholder="e.g., 12500"
                  />
                  {errors.population && (
                    <p className="text-sm text-red-600">{errors.population.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactPerson">Contact Person *</Label>
                  <Input
                    id="contactPerson"
                    {...register("contactPerson", { required: "Contact person is required" })}
                    placeholder="e.g., Ram Shrestha"
                  />
                  {errors.contactPerson && (
                    <p className="text-sm text-red-600">{errors.contactPerson.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactPhone">Contact Phone *</Label>
                  <Input
                    id="contactPhone"
                    {...register("contactPhone", { required: "Contact phone is required" })}
                    placeholder="e.g., +977-1-4412345"
                  />
                  {errors.contactPhone && (
                    <p className="text-sm text-red-600">{errors.contactPhone.message}</p>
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

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  {...register("description")}
                  placeholder="Additional notes about the constituency..."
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
                  Create Constituency
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Constituency</DialogTitle>
              <DialogDescription>Update the constituency details</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleUpdate)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-wardNumber">Ward Number *</Label>
                  <Input
                    id="edit-wardNumber"
                    {...register("wardNumber", { required: "Ward number is required" })}
                  />
                  {errors.wardNumber && (
                    <p className="text-sm text-red-600">{errors.wardNumber.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-areaName">Area Name *</Label>
                  <Input
                    id="edit-areaName"
                    {...register("areaName", { required: "Area name is required" })}
                  />
                  {errors.areaName && (
                    <p className="text-sm text-red-600">{errors.areaName.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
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
                  <Label htmlFor="edit-population">Population *</Label>
                  <Input
                    id="edit-population"
                    type="number"
                    {...register("population", {
                      required: "Population is required",
                      min: { value: 1, message: "Population must be greater than 0" },
                    })}
                  />
                  {errors.population && (
                    <p className="text-sm text-red-600">{errors.population.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-contactPerson">Contact Person *</Label>
                  <Input
                    id="edit-contactPerson"
                    {...register("contactPerson", { required: "Contact person is required" })}
                  />
                  {errors.contactPerson && (
                    <p className="text-sm text-red-600">{errors.contactPerson.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-contactPhone">Contact Phone *</Label>
                  <Input
                    id="edit-contactPhone"
                    {...register("contactPhone", { required: "Contact phone is required" })}
                  />
                  {errors.contactPhone && (
                    <p className="text-sm text-red-600">{errors.contactPhone.message}</p>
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

              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  {...register("description")}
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
                    setSelectedConstituency(null)
                    reset()
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                  Update Constituency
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
                This action cannot be undone. This will permanently delete the constituency{" "}
                <strong>{selectedConstituency?.wardNumber} - {selectedConstituency?.areaName}</strong> and all
                associated data.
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

