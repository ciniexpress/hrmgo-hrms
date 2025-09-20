import React, { useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Select,
  SelectItem,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Progress,
  Avatar,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Tabs,
  Tab
} from "@heroui/react";
import { Icon } from "@iconify/react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

// Sample leave data
const leaveData = [
  { month: "Jan", approved: 45, pending: 8, rejected: 3, total: 56 },
  { month: "Feb", approved: 52, pending: 6, rejected: 2, total: 60 },
  { month: "Mar", approved: 48, pending: 10, rejected: 4, total: 62 },
  { month: "Apr", approved: 55, pending: 7, rejected: 3, total: 65 },
  { month: "May", approved: 60, pending: 5, rejected: 2, total: 67 },
  { month: "Jun", approved: 58, pending: 8, rejected: 4, total: 70 },
  { month: "Jul", approved: 62, pending: 6, rejected: 3, total: 71 },
  { month: "Aug", approved: 65, pending: 9, rejected: 2, total: 76 },
  { month: "Sep", approved: 68, pending: 7, rejected: 5, total: 80 },
  { month: "Oct", approved: 70, pending: 8, rejected: 3, total: 81 },
  { month: "Nov", approved: 72, pending: 6, rejected: 4, total: 82 },
  { month: "Dec", approved: 75, pending: 10, rejected: 2, total: 87 },
];

const leaveTypeData = [
  { name: "Annual Leave", count: 320, color: "#0070F3" },
  { name: "Sick Leave", count: 180, color: "#F31260" },
  { name: "Personal Leave", count: 95, color: "#F5A524" },
  { name: "Maternity Leave", count: 45, color: "#17C964" },
  { name: "Paternity Leave", count: 25, color: "#8B5CF6" },
  { name: "Emergency Leave", count: 60, color: "#FF6B6B" },
  { name: "Study Leave", count: 30, color: "#8884D8" },
  { name: "Other", count: 40, color: "#10B981" },
];

const departmentLeaveData = [
  { name: "HR", approved: 95, pending: 12, rejected: 3, total: 110 },
  { name: "IT", approved: 120, pending: 15, rejected: 5, total: 140 },
  { name: "Finance", approved: 85, pending: 8, rejected: 2, total: 95 },
  { name: "Marketing", approved: 70, pending: 10, rejected: 4, total: 84 },
  { name: "Sales", approved: 90, pending: 12, rejected: 3, total: 105 },
  { name: "Operations", approved: 110, pending: 18, rejected: 7, total: 135 },
];

const employeeLeaveData = [
  {
    id: 1,
    name: "John Doe",
    department: "IT",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=1",
    leaveType: "Annual Leave",
    startDate: "2024-01-15",
    endDate: "2024-01-20",
    days: 5,
    status: "approved",
    reason: "Family vacation",
    appliedDate: "2024-01-10"
  },
  {
    id: 2,
    name: "Jane Smith",
    department: "HR",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=2",
    leaveType: "Sick Leave",
    startDate: "2024-01-18",
    endDate: "2024-01-19",
    days: 2,
    status: "approved",
    reason: "Medical appointment",
    appliedDate: "2024-01-17"
  },
  {
    id: 3,
    name: "Mike Johnson",
    department: "Finance",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=3",
    leaveType: "Personal Leave",
    startDate: "2024-01-25",
    endDate: "2024-01-26",
    days: 2,
    status: "pending",
    reason: "Personal matters",
    appliedDate: "2024-01-20"
  },
  {
    id: 4,
    name: "Sarah Wilson",
    department: "Marketing",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=4",
    leaveType: "Maternity Leave",
    startDate: "2024-02-01",
    endDate: "2024-05-01",
    days: 90,
    status: "approved",
    reason: "Maternity leave",
    appliedDate: "2024-01-15"
  },
  {
    id: 5,
    name: "David Brown",
    department: "Sales",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=5",
    leaveType: "Annual Leave",
    startDate: "2024-01-30",
    endDate: "2024-02-05",
    days: 6,
    status: "rejected",
    reason: "Holiday trip",
    appliedDate: "2024-01-25"
  },
];

export default function LeaveReport() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState("pdf");

  // Calculate totals
  const totalApproved = leaveData.reduce((sum, item) => sum + item.approved, 0);
  const totalPending = leaveData.reduce((sum, item) => sum + item.pending, 0);
  const totalRejected = leaveData.reduce((sum, item) => sum + item.rejected, 0);
  const totalLeaves = totalApproved + totalPending + totalRejected;
  const approvalRate = ((totalApproved / totalLeaves) * 100).toFixed(1);

  // Handle export
  const handleExport = () => {
    const data = {
      period: selectedPeriod,
      department: selectedDepartment,
      status: selectedStatus,
      totalApproved,
      totalPending,
      totalRejected,
      approvalRate,
      monthlyData: leaveData,
      leaveTypeData,
      departmentData: departmentLeaveData,
      employeeData: employeeLeaveData
    };

    if (exportFormat === "pdf") {
      console.log("Exporting PDF:", data);
    } else if (exportFormat === "excel") {
      console.log("Exporting Excel:", data);
    }
    
    setIsExportModalOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "success";
      case "pending": return "warning";
      case "rejected": return "danger";
      default: return "default";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "approved": return "Approved";
      case "pending": return "Pending";
      case "rejected": return "Rejected";
      default: return "Unknown";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Leave Reports</h1>
          <p className="text-default-500 mt-2">Employee leave tracking and analysis</p>
        </div>
        <div className="flex gap-2">
          <Select
            placeholder="Select Period"
            selectedKeys={[selectedPeriod]}
            onSelectionChange={(keys) => setSelectedPeriod(Array.from(keys)[0] as string)}
            className="w-40"
            variant="bordered"
          >
            <SelectItem key="2024">2024</SelectItem>
            <SelectItem key="2023">2023</SelectItem>
            <SelectItem key="2022">2022</SelectItem>
          </Select>
          <Select
            placeholder="Department"
            selectedKeys={[selectedDepartment]}
            onSelectionChange={(keys) => setSelectedDepartment(Array.from(keys)[0] as string)}
            className="w-40"
            variant="bordered"
          >
            <SelectItem key="all">All Departments</SelectItem>
            <SelectItem key="hr">HR</SelectItem>
            <SelectItem key="it">IT</SelectItem>
            <SelectItem key="finance">Finance</SelectItem>
            <SelectItem key="marketing">Marketing</SelectItem>
            <SelectItem key="sales">Sales</SelectItem>
            <SelectItem key="operations">Operations</SelectItem>
          </Select>
          <Button
            color="primary"
            startContent={<Icon icon="lucide:download" />}
            onPress={() => setIsExportModalOpen(true)}
          >
            Export Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-success">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-success/10">
              <Icon icon="lucide:check-circle" className="text-2xl text-success" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Approved Leaves</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {totalApproved.toLocaleString()}
              </h3>
              <p className="text-success text-sm mt-1">+8.5% from last month</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-warning">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-warning/10">
              <Icon icon="lucide:clock" className="text-2xl text-warning" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Pending Leaves</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {totalPending.toLocaleString()}
              </h3>
              <p className="text-warning text-sm mt-1">+2.1% from last month</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-danger">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-danger/10">
              <Icon icon="lucide:x-circle" className="text-2xl text-danger" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Rejected Leaves</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {totalRejected.toLocaleString()}
              </h3>
              <p className="text-danger text-sm mt-1">-15.3% from last month</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-primary">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-primary/10">
              <Icon icon="lucide:percent" className="text-2xl text-primary" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Approval Rate</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {approvalRate}%
              </h3>
              <p className="text-primary text-sm mt-1">+3.2% from last month</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Leave Trends */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Monthly Leave Trends</h4>
              <p className="text-xs text-default-500 mt-1">Approved vs Pending vs Rejected</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leaveData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [`${value}`, 
                      name === 'approved' ? 'Approved' : 
                      name === 'pending' ? 'Pending' : 'Rejected'
                    ]}
                    labelFormatter={(label) => `Month: ${label}`}
                  />
                  <Bar dataKey="approved" fill="#17C964" name="Approved" />
                  <Bar dataKey="pending" fill="#F5A524" name="Pending" />
                  <Bar dataKey="rejected" fill="#F31260" name="Rejected" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>

        {/* Leave Types Distribution */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Leave Types Distribution</h4>
              <p className="text-xs text-default-500 mt-1">Breakdown by leave type</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={leaveTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {leaveTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}`, 'Count']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Employee Leave Details Table */}
      <Card>
        <CardHeader className="pb-2 pt-6 px-6">
          <div>
            <h4 className="font-bold text-large text-foreground">Employee Leave Details</h4>
            <p className="text-xs text-default-500 mt-1">Recent leave applications and status</p>
          </div>
        </CardHeader>
        <CardBody className="px-6 py-4">
          <Table aria-label="Employee leave table">
            <TableHeader>
              <TableColumn>EMPLOYEE</TableColumn>
              <TableColumn>LEAVE TYPE</TableColumn>
              <TableColumn>DATES</TableColumn>
              <TableColumn>DAYS</TableColumn>
              <TableColumn>REASON</TableColumn>
              <TableColumn>APPLIED DATE</TableColumn>
              <TableColumn>STATUS</TableColumn>
            </TableHeader>
            <TableBody>
              {employeeLeaveData.map((leave) => (
                <TableRow key={leave.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={leave.avatar}
                        name={leave.name}
                        size="sm"
                      />
                      <div>
                        <p className="font-medium">{leave.name}</p>
                        <p className="text-sm text-default-500">{leave.department}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Chip size="sm" variant="flat" color="primary">
                      {leave.leaveType}
                    </Chip>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{leave.startDate}</span>
                      <span className="text-xs text-default-500">to {leave.endDate}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-semibold">
                      {leave.days} days
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-default-600">
                      {leave.reason}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-default-500">
                      {leave.appliedDate}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="sm"
                      color={getStatusColor(leave.status)}
                      variant="flat"
                    >
                      {getStatusLabel(leave.status)}
                    </Chip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardBody>
      </Card>

      {/* Export Modal */}
      <Modal isOpen={isExportModalOpen} onOpenChange={setIsExportModalOpen} placement="center">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">Export Leave Report</h3>
                <p className="text-sm text-default-500">Choose export format and options</p>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Select
                    label="Export Format"
                    placeholder="Select format"
                    selectedKeys={[exportFormat]}
                    onSelectionChange={(keys) => setExportFormat(Array.from(keys)[0] as string)}
                    variant="bordered"
                  >
                    <SelectItem key="pdf">PDF Document</SelectItem>
                    <SelectItem key="excel">Excel Spreadsheet</SelectItem>
                    <SelectItem key="csv">CSV File</SelectItem>
                  </Select>
                  <div className="text-sm text-default-500">
                    <p>• PDF: Complete report with charts and tables</p>
                    <p>• Excel: Data tables for further analysis</p>
                    <p>• CSV: Raw data for import into other systems</p>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleExport}>
                  Export
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
