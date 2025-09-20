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
  Tab,
  Divider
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

// Sample payroll data
const payrollData = [
  { month: "Jan", totalSalary: 125000, bonuses: 15000, deductions: 25000, netPay: 115000 },
  { month: "Feb", totalSalary: 130000, bonuses: 18000, deductions: 26000, netPay: 122000 },
  { month: "Mar", totalSalary: 128000, bonuses: 12000, deductions: 24000, netPay: 116000 },
  { month: "Apr", totalSalary: 135000, bonuses: 20000, deductions: 27000, netPay: 128000 },
  { month: "May", totalSalary: 140000, bonuses: 25000, deductions: 28000, netPay: 137000 },
  { month: "Jun", totalSalary: 138000, bonuses: 22000, deductions: 27600, netPay: 132400 },
  { month: "Jul", totalSalary: 142000, bonuses: 28000, deductions: 28400, netPay: 141600 },
  { month: "Aug", totalSalary: 145000, bonuses: 30000, deductions: 29000, netPay: 146000 },
  { month: "Sep", totalSalary: 148000, bonuses: 32000, deductions: 29600, netPay: 150400 },
  { month: "Oct", totalSalary: 150000, bonuses: 35000, deductions: 30000, netPay: 155000 },
  { month: "Nov", totalSalary: 152000, bonuses: 38000, deductions: 30400, netPay: 159600 },
  { month: "Dec", totalSalary: 155000, bonuses: 40000, deductions: 31000, netPay: 164000 },
];

const departmentPayrollData = [
  { name: "HR", employees: 8, totalSalary: 32000, avgSalary: 4000, bonuses: 5000 },
  { name: "IT", employees: 15, totalSalary: 75000, avgSalary: 5000, bonuses: 12000 },
  { name: "Finance", employees: 6, totalSalary: 36000, avgSalary: 6000, bonuses: 6000 },
  { name: "Marketing", employees: 10, totalSalary: 50000, avgSalary: 5000, bonuses: 8000 },
  { name: "Sales", employees: 12, totalSalary: 60000, avgSalary: 5000, bonuses: 15000 },
  { name: "Operations", employees: 20, totalSalary: 80000, avgSalary: 4000, bonuses: 10000 },
];

const employeePayrollData = [
  {
    id: 1,
    name: "John Doe",
    department: "IT",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=1",
    position: "Senior Developer",
    basicSalary: 6000,
    allowances: 1000,
    bonuses: 2000,
    deductions: 1200,
    netPay: 7800,
    status: "paid"
  },
  {
    id: 2,
    name: "Jane Smith",
    department: "HR",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=2",
    position: "HR Manager",
    basicSalary: 5500,
    allowances: 800,
    bonuses: 1500,
    deductions: 1100,
    netPay: 6700,
    status: "paid"
  },
  {
    id: 3,
    name: "Mike Johnson",
    department: "Finance",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=3",
    position: "Finance Director",
    basicSalary: 8000,
    allowances: 1500,
    bonuses: 3000,
    deductions: 1600,
    netPay: 10900,
    status: "paid"
  },
  {
    id: 4,
    name: "Sarah Wilson",
    department: "Marketing",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=4",
    position: "Marketing Manager",
    basicSalary: 5000,
    allowances: 700,
    bonuses: 1200,
    deductions: 1000,
    netPay: 5900,
    status: "pending"
  },
  {
    id: 5,
    name: "David Brown",
    department: "Sales",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=5",
    position: "Sales Executive",
    basicSalary: 4500,
    allowances: 600,
    bonuses: 2500,
    deductions: 900,
    netPay: 6700,
    status: "paid"
  },
];

const deductionTypes = [
  { name: "Tax", amount: 15000, color: "#F31260" },
  { name: "Insurance", amount: 8000, color: "#F5A524" },
  { name: "Retirement", amount: 5000, color: "#17C964" },
  { name: "Other", amount: 2000, color: "#8B5CF6" },
];

export default function PayrollReport() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState("pdf");

  // Calculate totals
  const totalSalary = payrollData.reduce((sum, item) => sum + item.totalSalary, 0);
  const totalBonuses = payrollData.reduce((sum, item) => sum + item.bonuses, 0);
  const totalDeductions = payrollData.reduce((sum, item) => sum + item.deductions, 0);
  const totalNetPay = payrollData.reduce((sum, item) => sum + item.netPay, 0);
  const avgNetPay = (totalNetPay / payrollData.length).toFixed(0);

  // Handle export
  const handleExport = () => {
    const data = {
      period: selectedPeriod,
      department: selectedDepartment,
      status: selectedStatus,
      totalSalary,
      totalBonuses,
      totalDeductions,
      totalNetPay,
      avgNetPay,
      monthlyData: payrollData,
      departmentData: departmentPayrollData,
      employeeData: employeePayrollData,
      deductionData: deductionTypes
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
      case "paid": return "success";
      case "pending": return "warning";
      case "failed": return "danger";
      default: return "default";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "paid": return "Paid";
      case "pending": return "Pending";
      case "failed": return "Failed";
      default: return "Unknown";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Payroll Reports</h1>
          <p className="text-default-500 mt-2">Employee payroll analysis and salary tracking</p>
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
        <Card className="border-l-4 border-l-primary">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-primary/10">
              <Icon icon="lucide:dollar-sign" className="text-2xl text-primary" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Total Salary</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                ${totalSalary.toLocaleString()}
              </h3>
              <p className="text-primary text-sm mt-1">+12.5% from last year</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-success">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-success/10">
              <Icon icon="lucide:gift" className="text-2xl text-success" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Total Bonuses</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                ${totalBonuses.toLocaleString()}
              </h3>
              <p className="text-success text-sm mt-1">+25.3% from last year</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-warning">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-warning/10">
              <Icon icon="lucide:minus-circle" className="text-2xl text-warning" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Total Deductions</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                ${totalDeductions.toLocaleString()}
              </h3>
              <p className="text-warning text-sm mt-1">+8.7% from last year</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-secondary">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-secondary/10">
              <Icon icon="lucide:credit-card" className="text-2xl text-secondary" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Net Pay</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                ${totalNetPay.toLocaleString()}
              </h3>
              <p className="text-secondary text-sm mt-1">Avg: ${avgNetPay}</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Payroll Trend */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Monthly Payroll Trend</h4>
              <p className="text-xs text-default-500 mt-1">Salary, bonuses, and net pay over time</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={payrollData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [`$${value.toLocaleString()}`, 
                      name === 'totalSalary' ? 'Total Salary' : 
                      name === 'bonuses' ? 'Bonuses' : 
                      name === 'netPay' ? 'Net Pay' : 'Deductions'
                    ]}
                    labelFormatter={(label) => `Month: ${label}`}
                  />
                  <Bar dataKey="totalSalary" fill="#0070F3" name="Total Salary" />
                  <Bar dataKey="bonuses" fill="#17C964" name="Bonuses" />
                  <Bar dataKey="netPay" fill="#8B5CF6" name="Net Pay" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>

        {/* Department Payroll Distribution */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Department Payroll</h4>
              <p className="text-xs text-default-500 mt-1">Salary distribution by department</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentPayrollData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={80} />
                  <Tooltip 
                    formatter={(value, name) => [`$${value.toLocaleString()}`, 
                      name === 'totalSalary' ? 'Total Salary' : 'Bonuses'
                    ]}
                  />
                  <Bar dataKey="totalSalary" fill="#0070F3" name="Total Salary" />
                  <Bar dataKey="bonuses" fill="#17C964" name="Bonuses" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Deduction Types Chart */}
      <Card>
        <CardHeader className="pb-2 pt-6 px-6">
          <div>
            <h4 className="font-bold text-large text-foreground">Deduction Types</h4>
            <p className="text-xs text-default-500 mt-1">Breakdown of salary deductions</p>
          </div>
        </CardHeader>
        <CardBody className="py-4 px-6">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deductionTypes}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {deductionTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Amount']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardBody>
      </Card>

      {/* Employee Payroll Details Table */}
      <Card>
        <CardHeader className="pb-2 pt-6 px-6">
          <div>
            <h4 className="font-bold text-large text-foreground">Employee Payroll Details</h4>
            <p className="text-xs text-default-500 mt-1">Individual salary breakdown for current month</p>
          </div>
        </CardHeader>
        <CardBody className="px-6 py-4">
          <Table aria-label="Employee payroll table">
            <TableHeader>
              <TableColumn>EMPLOYEE</TableColumn>
              <TableColumn>POSITION</TableColumn>
              <TableColumn>BASIC SALARY</TableColumn>
              <TableColumn>ALLOWANCES</TableColumn>
              <TableColumn>BONUSES</TableColumn>
              <TableColumn>DEDUCTIONS</TableColumn>
              <TableColumn>NET PAY</TableColumn>
              <TableColumn>STATUS</TableColumn>
            </TableHeader>
            <TableBody>
              {employeePayrollData.map((employee) => (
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
                        <p className="text-sm text-default-500">{employee.department}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium">{employee.position}</span>
                  </TableCell>
                  <TableCell>
                    <span className="font-semibold">
                      ${employee.basicSalary.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-primary font-semibold">
                      ${employee.allowances.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-success font-semibold">
                      ${employee.bonuses.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-warning font-semibold">
                      ${employee.deductions.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-secondary font-bold text-lg">
                      ${employee.netPay.toLocaleString()}
                    </span>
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
                <h3 className="text-lg font-semibold">Export Payroll Report</h3>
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
                    <p>• PDF: Complete report with charts and salary details</p>
                    <p>• Excel: Payroll data for accounting systems</p>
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
