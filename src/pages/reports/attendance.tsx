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

// Sample attendance data
const attendanceData = [
  { month: "Jan", present: 95, absent: 5, late: 8, earlyLeave: 3 },
  { month: "Feb", present: 92, absent: 8, late: 12, earlyLeave: 5 },
  { month: "Mar", present: 98, absent: 2, late: 6, earlyLeave: 2 },
  { month: "Apr", present: 94, absent: 6, late: 10, earlyLeave: 4 },
  { month: "May", present: 96, absent: 4, late: 7, earlyLeave: 3 },
  { month: "Jun", present: 93, absent: 7, late: 9, earlyLeave: 6 },
  { month: "Jul", present: 97, absent: 3, late: 5, earlyLeave: 2 },
  { month: "Aug", present: 95, absent: 5, late: 8, earlyLeave: 4 },
  { month: "Sep", present: 94, absent: 6, late: 11, earlyLeave: 5 },
  { month: "Oct", present: 96, absent: 4, late: 7, earlyLeave: 3 },
  { month: "Nov", present: 98, absent: 2, late: 4, earlyLeave: 1 },
  { month: "Dec", present: 95, absent: 5, late: 9, earlyLeave: 4 },
];

const departmentData = [
  { name: "HR", present: 98, absent: 2, late: 3, earlyLeave: 1 },
  { name: "IT", present: 95, absent: 5, late: 8, earlyLeave: 4 },
  { name: "Finance", present: 97, absent: 3, late: 5, earlyLeave: 2 },
  { name: "Marketing", present: 92, absent: 8, late: 12, earlyLeave: 6 },
  { name: "Sales", present: 94, absent: 6, late: 10, earlyLeave: 5 },
  { name: "Operations", present: 96, absent: 4, late: 7, earlyLeave: 3 },
];

const employeeAttendance = [
  {
    id: 1,
    name: "John Doe",
    department: "IT",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=1",
    present: 22,
    absent: 1,
    late: 3,
    earlyLeave: 2,
    attendanceRate: 95.7,
    status: "excellent"
  },
  {
    id: 2,
    name: "Jane Smith",
    department: "HR",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=2",
    present: 21,
    absent: 2,
    late: 5,
    earlyLeave: 3,
    attendanceRate: 91.3,
    status: "good"
  },
  {
    id: 3,
    name: "Mike Johnson",
    department: "Finance",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=3",
    present: 23,
    absent: 0,
    late: 1,
    earlyLeave: 0,
    attendanceRate: 100,
    status: "excellent"
  },
  {
    id: 4,
    name: "Sarah Wilson",
    department: "Marketing",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=4",
    present: 19,
    absent: 4,
    late: 8,
    earlyLeave: 6,
    attendanceRate: 82.6,
    status: "needs_improvement"
  },
  {
    id: 5,
    name: "David Brown",
    department: "Sales",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=5",
    present: 20,
    absent: 3,
    late: 6,
    earlyLeave: 4,
    attendanceRate: 87.0,
    status: "good"
  },
];

export default function AttendanceReport() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedView, setSelectedView] = useState("overview");
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState("pdf");

  // Calculate totals
  const totalPresent = attendanceData.reduce((sum, item) => sum + item.present, 0);
  const totalAbsent = attendanceData.reduce((sum, item) => sum + item.absent, 0);
  const totalLate = attendanceData.reduce((sum, item) => sum + item.late, 0);
  const totalEarlyLeave = attendanceData.reduce((sum, item) => sum + item.earlyLeave, 0);
  const totalDays = totalPresent + totalAbsent;
  const attendanceRate = ((totalPresent / totalDays) * 100).toFixed(1);

  // Handle export
  const handleExport = () => {
    const data = {
      period: selectedPeriod,
      department: selectedDepartment,
      totalPresent,
      totalAbsent,
      totalLate,
      totalEarlyLeave,
      attendanceRate,
      monthlyData: attendanceData,
      departmentData,
      employeeData: employeeAttendance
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
      case "excellent": return "success";
      case "good": return "primary";
      case "needs_improvement": return "warning";
      default: return "default";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "excellent": return "Excellent";
      case "good": return "Good";
      case "needs_improvement": return "Needs Improvement";
      default: return "Unknown";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Monthly Attendance Report</h1>
          <p className="text-default-500 mt-2">Employee attendance tracking and analysis</p>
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
              <p className="text-default-500 font-medium">Total Present</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {totalPresent.toLocaleString()}
              </h3>
              <p className="text-success text-sm mt-1">+5.2% from last month</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-danger">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-danger/10">
              <Icon icon="lucide:x-circle" className="text-2xl text-danger" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Total Absent</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {totalAbsent.toLocaleString()}
              </h3>
              <p className="text-danger text-sm mt-1">-12.3% from last month</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-warning">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-warning/10">
              <Icon icon="lucide:clock" className="text-2xl text-warning" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Late Arrivals</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {totalLate.toLocaleString()}
              </h3>
              <p className="text-warning text-sm mt-1">+2.1% from last month</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-primary">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-primary/10">
              <Icon icon="lucide:percent" className="text-2xl text-primary" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Attendance Rate</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {attendanceRate}%
              </h3>
              <p className="text-primary text-sm mt-1">+1.8% from last month</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Attendance Trend */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Monthly Attendance Trend</h4>
              <p className="text-xs text-default-500 mt-1">Present vs Absent over time</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [`${value}`, name === 'present' ? 'Present' : 'Absent']}
                    labelFormatter={(label) => `Month: ${label}`}
                  />
                  <Bar dataKey="present" fill="#17C964" name="Present" />
                  <Bar dataKey="absent" fill="#F31260" name="Absent" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>

        {/* Department Attendance */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Department Attendance</h4>
              <p className="text-xs text-default-500 mt-1">Attendance by department</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={80} />
                  <Tooltip 
                    formatter={(value, name) => [`${value}`, name === 'present' ? 'Present' : 'Absent']}
                  />
                  <Bar dataKey="present" fill="#17C964" name="Present" />
                  <Bar dataKey="absent" fill="#F31260" name="Absent" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Employee Attendance Table */}
      <Card>
        <CardHeader className="pb-2 pt-6 px-6">
          <div>
            <h4 className="font-bold text-large text-foreground">Employee Attendance Details</h4>
            <p className="text-xs text-default-500 mt-1">Individual attendance records for current month</p>
          </div>
        </CardHeader>
        <CardBody className="px-6 py-4">
          <Table aria-label="Employee attendance table">
            <TableHeader>
              <TableColumn>EMPLOYEE</TableColumn>
              <TableColumn>DEPARTMENT</TableColumn>
              <TableColumn>PRESENT</TableColumn>
              <TableColumn>ABSENT</TableColumn>
              <TableColumn>LATE</TableColumn>
              <TableColumn>EARLY LEAVE</TableColumn>
              <TableColumn>ATTENDANCE RATE</TableColumn>
              <TableColumn>STATUS</TableColumn>
            </TableHeader>
            <TableBody>
              {employeeAttendance.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={employee.avatar}
                        name={employee.name}
                        size="sm"
                      />
                      <div>
                        <p className="font-medium">{employee.name}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Chip size="sm" variant="flat" color="default">
                      {employee.department}
                    </Chip>
                  </TableCell>
                  <TableCell>
                    <span className="text-success font-semibold">
                      {employee.present}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-danger font-semibold">
                      {employee.absent}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-warning font-semibold">
                      {employee.late}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-primary font-semibold">
                      {employee.earlyLeave}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress
                        value={employee.attendanceRate}
                        className="w-16"
                        color={employee.attendanceRate > 95 ? "success" : employee.attendanceRate > 85 ? "warning" : "danger"}
                      />
                      <span className="text-sm font-medium">{employee.attendanceRate}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="sm"
                      color={getStatusColor(employee.status)}
                      variant="flat"
                    >
                      {getStatusLabel(employee.status)}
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
                <h3 className="text-lg font-semibold">Export Attendance Report</h3>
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
