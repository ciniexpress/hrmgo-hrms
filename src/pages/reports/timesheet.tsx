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

// Sample timesheet data
const timesheetData = [
  { week: "Week 1", hours: 40, overtime: 5, projects: 3, efficiency: 95 },
  { week: "Week 2", hours: 42, overtime: 8, projects: 4, efficiency: 92 },
  { week: "Week 3", hours: 38, overtime: 3, projects: 2, efficiency: 98 },
  { week: "Week 4", hours: 45, overtime: 10, projects: 5, efficiency: 88 },
  { week: "Week 5", hours: 40, overtime: 6, projects: 3, efficiency: 94 },
  { week: "Week 6", hours: 43, overtime: 7, projects: 4, efficiency: 90 },
  { week: "Week 7", hours: 39, overtime: 4, projects: 2, efficiency: 96 },
  { week: "Week 8", hours: 41, overtime: 5, projects: 3, efficiency: 93 },
];

const projectData = [
  { name: "Project Alpha", hours: 120, budget: 15000, spent: 12000, progress: 80 },
  { name: "Project Beta", hours: 95, budget: 12000, spent: 9500, progress: 79 },
  { name: "Project Gamma", hours: 80, budget: 10000, spent: 8000, progress: 80 },
  { name: "Project Delta", hours: 60, budget: 8000, spent: 6000, progress: 75 },
  { name: "Project Epsilon", hours: 45, budget: 6000, spent: 4500, progress: 75 },
  { name: "Maintenance", hours: 30, budget: 4000, spent: 3000, progress: 75 },
];

const employeeTimesheetData = [
  {
    id: 1,
    name: "John Doe",
    department: "IT",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=1",
    position: "Senior Developer",
    totalHours: 160,
    regularHours: 140,
    overtimeHours: 20,
    projects: 4,
    efficiency: 95,
    status: "completed"
  },
  {
    id: 2,
    name: "Jane Smith",
    department: "HR",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=2",
    position: "HR Manager",
    totalHours: 150,
    regularHours: 150,
    overtimeHours: 0,
    projects: 3,
    efficiency: 98,
    status: "completed"
  },
  {
    id: 3,
    name: "Mike Johnson",
    department: "Finance",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=3",
    position: "Finance Director",
    totalHours: 165,
    regularHours: 140,
    overtimeHours: 25,
    projects: 5,
    efficiency: 92,
    status: "completed"
  },
  {
    id: 4,
    name: "Sarah Wilson",
    department: "Marketing",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=4",
    position: "Marketing Manager",
    totalHours: 145,
    regularHours: 140,
    overtimeHours: 5,
    projects: 3,
    efficiency: 88,
    status: "pending"
  },
  {
    id: 5,
    name: "David Brown",
    department: "Sales",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=5",
    position: "Sales Executive",
    totalHours: 155,
    regularHours: 140,
    overtimeHours: 15,
    projects: 4,
    efficiency: 90,
    status: "completed"
  },
];

const taskData = [
  { name: "Development", hours: 200, color: "#0070F3" },
  { name: "Testing", hours: 80, color: "#17C964" },
  { name: "Design", hours: 60, color: "#F5A524" },
  { name: "Documentation", hours: 40, color: "#8B5CF6" },
  { name: "Meetings", hours: 30, color: "#F31260" },
  { name: "Other", hours: 20, color: "#8884D8" },
];

export default function TimesheetReport() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024");
  const [selectedEmployee, setSelectedEmployee] = useState("all");
  const [selectedProject, setSelectedProject] = useState("all");
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState("pdf");

  // Calculate totals
  const totalHours = timesheetData.reduce((sum, item) => sum + item.hours, 0);
  const totalOvertime = timesheetData.reduce((sum, item) => sum + item.overtime, 0);
  const avgEfficiency = (timesheetData.reduce((sum, item) => sum + item.efficiency, 0) / timesheetData.length).toFixed(1);
  const totalProjects = timesheetData.reduce((sum, item) => sum + item.projects, 0);

  // Handle export
  const handleExport = () => {
    const data = {
      period: selectedPeriod,
      employee: selectedEmployee,
      project: selectedProject,
      totalHours,
      totalOvertime,
      avgEfficiency,
      totalProjects,
      weeklyData: timesheetData,
      projectData,
      employeeData: employeeTimesheetData,
      taskData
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
      case "completed": return "success";
      case "pending": return "warning";
      case "incomplete": return "danger";
      default: return "default";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed": return "Completed";
      case "pending": return "Pending";
      case "incomplete": return "Incomplete";
      default: return "Unknown";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Timesheet Reports</h1>
          <p className="text-default-500 mt-2">Employee time tracking and project hours analysis</p>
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
            placeholder="Employee"
            selectedKeys={[selectedEmployee]}
            onSelectionChange={(keys) => setSelectedEmployee(Array.from(keys)[0] as string)}
            className="w-40"
            variant="bordered"
          >
            <SelectItem key="all">All Employees</SelectItem>
            <SelectItem key="john">John Doe</SelectItem>
            <SelectItem key="jane">Jane Smith</SelectItem>
            <SelectItem key="mike">Mike Johnson</SelectItem>
            <SelectItem key="sarah">Sarah Wilson</SelectItem>
            <SelectItem key="david">David Brown</SelectItem>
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
              <Icon icon="lucide:clock" className="text-2xl text-primary" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Total Hours</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {totalHours.toLocaleString()}
              </h3>
              <p className="text-primary text-sm mt-1">+8.5% from last month</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-warning">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-warning/10">
              <Icon icon="lucide:zap" className="text-2xl text-warning" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Overtime Hours</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {totalOvertime.toLocaleString()}
              </h3>
              <p className="text-warning text-sm mt-1">+12.3% from last month</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-success">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-success/10">
              <Icon icon="lucide:target" className="text-2xl text-success" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Avg Efficiency</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {avgEfficiency}%
              </h3>
              <p className="text-success text-sm mt-1">+2.1% from last month</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-secondary">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-secondary/10">
              <Icon icon="lucide:folder" className="text-2xl text-secondary" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Total Projects</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {totalProjects.toLocaleString()}
              </h3>
              <p className="text-secondary text-sm mt-1">+15.7% from last month</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Hours Trend */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Weekly Hours Trend</h4>
              <p className="text-xs text-default-500 mt-1">Regular hours vs overtime over time</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={timesheetData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [`${value}`, 
                      name === 'hours' ? 'Regular Hours' : 
                      name === 'overtime' ? 'Overtime Hours' : 'Efficiency %'
                    ]}
                    labelFormatter={(label) => `Week: ${label}`}
                  />
                  <Bar dataKey="hours" fill="#0070F3" name="Regular Hours" />
                  <Bar dataKey="overtime" fill="#F5A524" name="Overtime Hours" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>

        {/* Task Distribution */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Task Distribution</h4>
              <p className="text-xs text-default-500 mt-1">Hours spent on different tasks</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={taskData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="hours"
                  >
                    {taskData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} hours`, 'Hours']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Project Hours Table */}
      <Card>
        <CardHeader className="pb-2 pt-6 px-6">
          <div>
            <h4 className="font-bold text-large text-foreground">Project Hours Breakdown</h4>
            <p className="text-xs text-default-500 mt-1">Hours and budget tracking by project</p>
          </div>
        </CardHeader>
        <CardBody className="px-6 py-4">
          <Table aria-label="Project hours table">
            <TableHeader>
              <TableColumn>PROJECT</TableColumn>
              <TableColumn>HOURS</TableColumn>
              <TableColumn>BUDGET</TableColumn>
              <TableColumn>SPENT</TableColumn>
              <TableColumn>REMAINING</TableColumn>
              <TableColumn>PROGRESS</TableColumn>
              <TableColumn>STATUS</TableColumn>
            </TableHeader>
            <TableBody>
              {projectData.map((project, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{project.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-semibold">
                      {project.hours} hrs
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-primary font-semibold">
                      ${project.budget.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-warning font-semibold">
                      ${project.spent.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-success font-semibold">
                      ${(project.budget - project.spent).toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress
                        value={project.progress}
                        className="w-16"
                        color={project.progress > 80 ? "success" : project.progress > 60 ? "warning" : "danger"}
                      />
                      <span className="text-sm font-medium">{project.progress}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="sm"
                      color={project.progress > 80 ? "success" : project.progress > 60 ? "warning" : "danger"}
                      variant="flat"
                    >
                      {project.progress > 80 ? "On Track" : project.progress > 60 ? "In Progress" : "Behind"}
                    </Chip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardBody>
      </Card>

      {/* Employee Timesheet Table */}
      <Card>
        <CardHeader className="pb-2 pt-6 px-6">
          <div>
            <h4 className="font-bold text-large text-foreground">Employee Timesheet Summary</h4>
            <p className="text-xs text-default-500 mt-1">Individual timesheet records for current month</p>
          </div>
        </CardHeader>
        <CardBody className="px-6 py-4">
          <Table aria-label="Employee timesheet table">
            <TableHeader>
              <TableColumn>EMPLOYEE</TableColumn>
              <TableColumn>POSITION</TableColumn>
              <TableColumn>TOTAL HOURS</TableColumn>
              <TableColumn>REGULAR HOURS</TableColumn>
              <TableColumn>OVERTIME HOURS</TableColumn>
              <TableColumn>PROJECTS</TableColumn>
              <TableColumn>EFFICIENCY</TableColumn>
              <TableColumn>STATUS</TableColumn>
            </TableHeader>
            <TableBody>
              {employeeTimesheetData.map((employee) => (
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
                      {employee.totalHours} hrs
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-primary font-semibold">
                      {employee.regularHours} hrs
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-warning font-semibold">
                      {employee.overtimeHours} hrs
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-secondary font-semibold">
                      {employee.projects}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress
                        value={employee.efficiency}
                        className="w-16"
                        color={employee.efficiency > 95 ? "success" : employee.efficiency > 85 ? "warning" : "danger"}
                      />
                      <span className="text-sm font-medium">{employee.efficiency}%</span>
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
                <h3 className="text-lg font-semibold">Export Timesheet Report</h3>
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
                    <p>• PDF: Complete report with charts and timesheet details</p>
                    <p>• Excel: Timesheet data for payroll processing</p>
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
