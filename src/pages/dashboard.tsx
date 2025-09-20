import React from "react";
    import { 
      Card, 
      CardBody, 
      CardHeader,
      CardFooter,
      Button,
      Table,
      TableHeader,
      TableColumn,
      TableBody,
      TableRow,
      TableCell,
      Avatar,
      Chip,
  Divider,
  Progress,
  Badge,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Tabs,
  Tab,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Input,
  Textarea,
  Select,
  SelectItem
    } from "@heroui/react";
    import { Icon } from "@iconify/react";
    import {
      AreaChart,
      Area,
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
  Cell,
  ComposedChart,
  Scatter,
  ScatterChart,
  ZAxis
    } from "recharts";
import { useAuth } from "../contexts/AuthContext";
import { useEvents } from "../contexts/EventsContext";
import { useHistory } from "react-router-dom";
    
// Enhanced data for HRMGo-style dashboard
    const attendanceData = [
  { name: "Mon", present: 142, absent: 8, late: 2, overtime: 12 },
  { name: "Tue", present: 145, absent: 5, late: 2, overtime: 8 },
  { name: "Wed", present: 143, absent: 7, late: 2, overtime: 15 },
  { name: "Thu", present: 140, absent: 10, late: 2, overtime: 10 },
  { name: "Fri", present: 138, absent: 12, late: 2, overtime: 18 },
  { name: "Sat", present: 25, absent: 0, late: 0, overtime: 5 },
  { name: "Sun", present: 15, absent: 0, late: 0, overtime: 3 },
];

const payrollData = [
  { name: "Jan", salary: 450000, bonus: 25000, overtime: 15000 },
  { name: "Feb", salary: 460000, bonus: 30000, overtime: 12000 },
  { name: "Mar", salary: 470000, bonus: 35000, overtime: 18000 },
  { name: "Apr", salary: 480000, bonus: 28000, overtime: 20000 },
  { name: "May", salary: 490000, bonus: 40000, overtime: 22000 },
  { name: "Jun", salary: 500000, bonus: 45000, overtime: 25000 },
    ];
    
    const departmentData = [
  { name: "IT", value: 35, color: "#0070F3" },
  { name: "HR", value: 20, color: "#00C49F" },
  { name: "Finance", value: 18, color: "#FFBB28" },
  { name: "Marketing", value: 15, color: "#FF8042" },
  { name: "Operations", value: 12, color: "#8884D8" },
];

const performanceData = [
  { name: "Q1", target: 100, achieved: 95, efficiency: 95 },
  { name: "Q2", target: 100, achieved: 102, efficiency: 102 },
  { name: "Q3", target: 100, achieved: 98, efficiency: 98 },
  { name: "Q4", target: 100, achieved: 105, efficiency: 105 },
];

    const recentEmployees = [
  { 
    id: 1, 
    name: "Sarah Johnson", 
    role: "Senior Developer", 
    department: "IT", 
    status: "active", 
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=1",
    joinDate: "2024-01-15",
    performance: 95
  },
  { 
    id: 2, 
    name: "Michael Chen", 
    role: "HR Manager", 
    department: "HR", 
    status: "active", 
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=2",
    joinDate: "2024-02-01",
    performance: 88
  },
  { 
    id: 3, 
    name: "Emily Rodriguez", 
    role: "Marketing Lead", 
    department: "Marketing", 
    status: "on_leave", 
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=3",
    joinDate: "2024-01-20",
    performance: 92
  },
  { 
    id: 4, 
    name: "David Kim", 
    role: "Finance Analyst", 
    department: "Finance", 
    status: "active", 
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=4",
    joinDate: "2024-03-10",
    performance: 90
  },
    ];
    
    const upcomingEvents = [
  { id: 1, title: "All Hands Meeting", date: "Today, 2:00 PM", type: "meeting", attendees: 150 },
  { id: 2, title: "Q4 Performance Reviews", date: "Tomorrow, 9:00 AM", type: "review", attendees: 25 },
  { id: 3, title: "Team Building Event", date: "Jul 15, 10:00 AM", type: "event", attendees: 50 },
  { id: 4, title: "Project Deadline", date: "Jul 20, 5:00 PM", type: "deadline", attendees: 8 },
];

const leaveRequests = [
  { id: 1, name: "John Smith", department: "IT", type: "Annual Leave", days: 5, status: "pending", startDate: "2024-07-15" },
  { id: 2, name: "Lisa Wang", department: "HR", type: "Sick Leave", days: 2, status: "approved", startDate: "2024-07-10" },
  { id: 3, name: "Robert Brown", department: "Finance", type: "Personal Leave", days: 3, status: "pending", startDate: "2024-07-18" },
  { id: 4, name: "Maria Garcia", department: "Marketing", type: "Maternity Leave", days: 90, status: "approved", startDate: "2024-08-01" },
];

const notifications = [
  { id: 1, title: "New employee onboarding", message: "Sarah Johnson completed onboarding", time: "2 hours ago", type: "success" },
  { id: 2, title: "Leave request pending", message: "John Smith requested 5 days leave", time: "4 hours ago", type: "warning" },
  { id: 3, title: "Payroll processed", message: "June payroll has been processed", time: "1 day ago", type: "info" },
  { id: 4, title: "Performance review due", message: "Q2 performance reviews are due", time: "2 days ago", type: "danger" },
];

const meetings = [
  { id: 1, title: "Daily Standup", time: "9:00 AM", duration: "30 min", attendees: 8, status: "upcoming", type: "daily" },
  { id: 2, title: "Sprint Planning", time: "2:00 PM", duration: "2 hours", attendees: 12, status: "upcoming", type: "planning" },
  { id: 3, title: "Client Review", time: "4:00 PM", duration: "1 hour", attendees: 5, status: "upcoming", type: "client" },
  { id: 4, title: "Team Retrospective", time: "10:00 AM", duration: "1.5 hours", attendees: 15, status: "completed", type: "retrospective" },
];

    
    export default function Dashboard() {
  const { user } = useAuth();
  const { getUpcomingEvents, addEvent } = useEvents();
  const [selectedPeriod, setSelectedPeriod] = React.useState("30days");
  const history = useHistory();
  const [selectedTab, setSelectedTab] = React.useState("overview");
  const [isAddEventModalOpen, setIsAddEventModalOpen] = React.useState(false);
  const [eventForm, setEventForm] = React.useState({
    title: "",
    type: "meeting",
    start: new Date(),
    end: new Date(),
    description: "",
    location: "",
    attendees: 1,
    organizer: "",
    status: "confirmed"
  });

  // Get upcoming events from context
  const upcomingEvents = getUpcomingEvents(4);

  // Handle adding new event from dashboard
  const handleAddEvent = () => {
    if (!eventForm.title || !eventForm.start || !eventForm.end) {
      return;
    }
    
    addEvent({
      title: eventForm.title,
      type: eventForm.type,
      start: new Date(eventForm.start),
      end: new Date(eventForm.end),
      description: eventForm.description,
      location: eventForm.location,
      attendees: eventForm.attendees,
      organizer: eventForm.organizer,
      status: eventForm.status
    });
    setIsAddEventModalOpen(false);
    setEventForm({
      title: "",
      type: "meeting",
      start: new Date(),
      end: new Date(),
      description: "",
      location: "",
      attendees: 1,
      organizer: "",
      status: "confirmed"
    });
  };

      // Handle export report
  const handleExportReport = () => {
    const csvContent = [
      ['Metric', 'Value', 'Change', 'Status'],
      ['Total Employees', '150', '12%', 'Positive'],
      ['Active Projects', '8', '25%', 'Positive'],
      ['Pending Tasks', '23', '15%', 'Positive'],
      ['Completed Tasks', '127', '8%', 'Positive'],
      ['Department Distribution', '', '', ''],
      ...departmentData.map(dept => ['', dept.name, dept.value.toString(), '']),
      ['Recent Employees', '', '', ''],
      ...recentEmployees.map(emp => ['', emp.name, emp.role, emp.status])
    ].map(row => row.map(field => `"${field}"`).join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `dashboard_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

      return (
    <div className="space-y-6 p-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-default-500 mt-2">Welcome back, {user?.name || 'User'}! Here's what's happening today.</p>
            </div>
            <div className="flex gap-2">
          <Dropdown>
            <DropdownTrigger>
              <Button variant="flat" endContent={<Icon icon="lucide:chevron-down" />}>
                <Icon icon="lucide:calendar" />
                {selectedPeriod === "7days" ? "Last 7 days" : 
                 selectedPeriod === "30days" ? "Last 30 days" :
                 selectedPeriod === "90days" ? "Last 90 days" : "Last year"}
              </Button>
            </DropdownTrigger>
            <DropdownMenu 
              aria-label="Time period selection"
              selectedKeys={[selectedPeriod]}
              onSelectionChange={(keys) => setSelectedPeriod(Array.from(keys)[0] as string)}
            >
              <DropdownItem key="7days">Last 7 days</DropdownItem>
              <DropdownItem key="30days">Last 30 days</DropdownItem>
              <DropdownItem key="90days">Last 90 days</DropdownItem>
              <DropdownItem key="1year">Last year</DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <Button 
            color="primary" 
            startContent={<Icon icon="lucide:download" />}
            onPress={handleExportReport}
          >
            Export Report
              </Button>
            </div>
          </div>
          
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-primary">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-xl bg-primary/10">
                    <Icon icon="lucide:users" className="text-2xl text-primary" />
                  </div>
            <div className="flex-1">
              <p className="text-default-500 text-sm font-medium">Total Employees</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">152</h3>
              <div className="flex items-center gap-2 mt-2">
                <Icon icon="lucide:trending-up" className="text-success text-sm" />
                <span className="text-success text-xs font-medium">+2.5% from last month</span>
              </div>
                  </div>
                </CardBody>
              </Card>
            
        <Card className="border-l-4 border-l-success">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-xl bg-success/10">
                    <Icon icon="lucide:check-circle" className="text-2xl text-success" />
                  </div>
            <div className="flex-1">
              <p className="text-default-500 text-sm font-medium">Present Today</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">142</h3>
              <div className="flex items-center gap-2 mt-2">
                <Icon icon="lucide:trending-up" className="text-success text-sm" />
                <span className="text-success text-xs font-medium">93.4% attendance rate</span>
              </div>
                  </div>
                </CardBody>
              </Card>
            
        <Card className="border-l-4 border-l-warning">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-xl bg-warning/10">
              <Icon icon="lucide:calendar-off" className="text-2xl text-warning" />
                  </div>
            <div className="flex-1">
              <p className="text-default-500 text-sm font-medium">On Leave</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">7</h3>
              <div className="flex items-center gap-2 mt-2">
                <Icon icon="lucide:minus" className="text-warning text-sm" />
                <span className="text-warning text-xs font-medium">4.6% of workforce</span>
              </div>
                  </div>
                </CardBody>
              </Card>
            
        <Card className="border-l-4 border-l-danger">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-xl bg-danger/10">
                    <Icon icon="lucide:briefcase" className="text-2xl text-danger" />
                  </div>
            <div className="flex-1">
              <p className="text-default-500 text-sm font-medium">Open Positions</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">12</h3>
              <div className="flex items-center gap-2 mt-2">
                <Icon icon="lucide:trending-up" className="text-danger text-sm" />
                <span className="text-danger text-xs font-medium">+3 from last month</span>
              </div>
                  </div>
                </CardBody>
              </Card>
          </div>
          
      {/* Dashboard Tabs */}
      <Card>
        <CardBody className="p-6">
          <Tabs
            selectedKey={selectedTab} 
            onSelectionChange={(key) => setSelectedTab(key as string)}
            className="w-full"
            variant="underlined"
          >
            <Tab key="overview" title="Overview">
              <div className="space-y-6 mt-6">
          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2 pt-6 px-6 flex-col items-start">
                <div className="flex items-center justify-between w-full">
                  <div>
                    <h4 className="font-bold text-large text-foreground">Attendance Overview</h4>
                    <p className="text-default-500 text-small mt-1">Weekly attendance breakdown</p>
                  </div>
                        <Dropdown>
                          <DropdownTrigger>
                            <Button isIconOnly variant="light" size="sm">
                              <Icon icon="lucide:more-horizontal" />
                            </Button>
                          </DropdownTrigger>
                          <DropdownMenu aria-label="Chart actions">
                            <DropdownItem key="export">Export Data</DropdownItem>
                            <DropdownItem key="settings">Chart Settings</DropdownItem>
                          </DropdownMenu>
                        </Dropdown>
                      </div>
              </CardHeader>
              <CardBody className="overflow-visible py-4 px-6">
                <ResponsiveContainer width="100%" height={300}>
                        <ComposedChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                          <Bar dataKey="present" stackId="a" fill="#0070F3" name="Present" />
                          <Bar dataKey="late" stackId="a" fill="#F5A524" name="Late" />
                          <Bar dataKey="absent" stackId="a" fill="#F31260" name="Absent" />
                          <Line type="monotone" dataKey="overtime" stroke="#00C49F" strokeWidth={2} name="Overtime Hours" />
                        </ComposedChart>
                </ResponsiveContainer>
              </CardBody>
            </Card>
            
            <Card>
              <CardHeader className="pb-2 pt-6 px-6 flex-col items-start">
                <div className="flex items-center justify-between w-full">
                  <div>
                    <h4 className="font-bold text-large text-foreground">Payroll Analytics</h4>
                    <p className="text-default-500 text-small mt-1">Monthly payroll breakdown</p>
                  </div>
                        <Badge color="success" variant="flat" size="sm">
                          <Icon icon="lucide:activity" className="text-success" />
                          Live
                        </Badge>
                      </div>
              </CardHeader>
              <CardBody className="overflow-visible py-4 px-6">
                <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={payrollData}>
                    <defs>
                            <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0070F3" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#0070F3" stopOpacity={0}/>
                      </linearGradient>
                            <linearGradient id="colorBonus" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#00C49F" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="#00C49F" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                          <Tooltip formatter={(value, name) => [`$${value.toLocaleString()}`, name] } />
                          <Area type="monotone" dataKey="salary" stroke="#0070F3" fillOpacity={1} fill="url(#colorSalary)" name="Base Salary" />
                          <Area type="monotone" dataKey="bonus" stroke="#00C49F" fillOpacity={1} fill="url(#colorBonus)" name="Bonus" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardBody>
            </Card>
          </div>
          
          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Department Distribution */}
            <Card>
              <CardHeader className="pb-2 pt-6 px-6 flex-col items-start">
                <h4 className="font-bold text-large text-foreground">Department Distribution</h4>
                <p className="text-default-500 text-small mt-1">Employee count by department</p>
              </CardHeader>
              <CardBody className="overflow-visible py-4 px-6">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {departmentData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardBody>
            </Card>
            
            {/* Recent Employees */}
            <Card>
              <CardHeader className="pb-0 pt-4 px-4 flex-col items-start">
                      <div className="flex items-center justify-between w-full">
                        <div>
                <h4 className="font-bold text-large">Recent Employees</h4>
                          <p className="text-default-500 text-small">Newly joined team members</p>
                        </div>
                        <Badge color="primary" variant="flat" size="sm">4</Badge>
                      </div>
              </CardHeader>
              <CardBody className="px-6 py-4">
                <Table removeWrapper aria-label="Recent employees table">
                  <TableHeader>
                          <TableColumn>EMPLOYEE</TableColumn>
                          <TableColumn>PERFORMANCE</TableColumn>
                    <TableColumn>STATUS</TableColumn>
                  </TableHeader>
                  <TableBody>
                    {recentEmployees.map((employee) => (
                      <TableRow key={employee.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar src={employee.avatar} size="sm" />
                            <div>
                              <p className="text-sm font-medium">{employee.name}</p>
                                    <p className="text-xs text-default-500">{employee.role}</p>
                            </div>
                          </div>
                        </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Progress 
                                    value={employee.performance} 
                                    className="w-12" 
                                    size="sm"
                                    color={employee.performance >= 90 ? "success" : employee.performance >= 80 ? "warning" : "danger"}
                                  />
                                  <span className="text-xs text-default-500">{employee.performance}%</span>
                                </div>
                              </TableCell>
                        <TableCell>
                          <Chip 
                            size="sm" 
                            color={employee.status === "active" ? "success" : "warning"}
                            variant="flat"
                          >
                                  {employee.status.replace('_', ' ')}
                          </Chip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardBody>
              <CardFooter className="px-6 pb-6">
                <Button variant="light" color="primary" size="sm" className="w-full">
                  View All Employees
                </Button>
              </CardFooter>
            </Card>
            
            {/* Upcoming Events */}
            <Card>
              <CardHeader className="pb-2 pt-6 px-6 flex-col items-start">
                <div className="flex items-center justify-between w-full">
                  <div>
                    <h4 className="font-bold text-large text-foreground">Upcoming Events</h4>
                    <p className="text-default-500 text-small mt-1">Schedule for this week</p>
                  </div>
                        <Button 
                          isIconOnly 
                          variant="light" 
                          size="sm"
                          onPress={() => setIsAddEventModalOpen(true)}
                        >
                          <Icon icon="lucide:plus" />
                        </Button>
                      </div>
              </CardHeader>
              <CardBody className="px-6 py-4">
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                          <div key={event.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-default-50 transition-colors">
                      <div className={`p-2 rounded-full ${
                        event.type === "meeting" ? "bg-primary/10 text-primary" :
                        event.type === "deadline" ? "bg-danger/10 text-danger" :
                        event.type === "review" ? "bg-warning/10 text-warning" :
                        "bg-success/10 text-success"
                      }`}>
                        <Icon 
                          icon={
                            event.type === "meeting" ? "lucide:users" :
                            event.type === "deadline" ? "lucide:alert-circle" :
                            event.type === "review" ? "lucide:clipboard-check" :
                            "lucide:calendar"
                          } 
                          className="text-lg" 
                        />
                      </div>
                            <div className="flex-1">
                              <p className="font-medium text-sm">{event.title}</p>
                        <p className="text-xs text-default-500">{new Date(event.start).toLocaleDateString()}</p>
                              <p className="text-xs text-default-400">{event.attendees} attendees</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
              <CardFooter className="px-6 pb-6">
                <Button 
                  variant="light" 
                  color="primary" 
                  size="sm" 
                  className="w-full"
                  onPress={() => history.push('/dashboard/calendar')}
                >
                  View Calendar
                </Button>
              </CardFooter>
            </Card>
          </div>
              </div>
            </Tab>

            <Tab key="attendance" title="Attendance">
              <div className="space-y-6 mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold text-large">Weekly Attendance</h4>
                    </CardHeader>
                    <CardBody>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={attendanceData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="present" fill="#0070F3" name="Present" />
                          <Bar dataKey="late" fill="#F5A524" name="Late" />
                          <Bar dataKey="absent" fill="#F31260" name="Absent" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold text-large">Performance Metrics</h4>
                    </CardHeader>
                    <CardBody>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Line type="monotone" dataKey="target" stroke="#8884d8" strokeWidth={2} name="Target" strokeDasharray="5 5" />
                          <Line type="monotone" dataKey="achieved" stroke="#00C49F" strokeWidth={3} name="Achieved" />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardBody>
                  </Card>
                </div>
              </div>
            </Tab>

            <Tab key="hr" title="HR Management">
              <div className="space-y-6 mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold text-large">Leave Requests</h4>
                    </CardHeader>
                    <CardBody>
                      <Table removeWrapper aria-label="Leave requests table">
                        <TableHeader>
                          <TableColumn>EMPLOYEE</TableColumn>
                          <TableColumn>TYPE</TableColumn>
                          <TableColumn>DAYS</TableColumn>
                          <TableColumn>STATUS</TableColumn>
                        </TableHeader>
                        <TableBody>
                          {leaveRequests.map((request) => (
                            <TableRow key={request.id}>
                              <TableCell>
                                <div>
                                  <p className="text-sm font-medium">{request.name}</p>
                                  <p className="text-xs text-default-500">{request.department}</p>
                                </div>
                              </TableCell>
                              <TableCell>{request.type}</TableCell>
                              <TableCell>{request.days}</TableCell>
                              <TableCell>
                                <Chip 
                                  size="sm" 
                                  color={request.status === "approved" ? "success" : "warning"}
                                  variant="flat"
                                >
                                  {request.status}
                                </Chip>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardBody>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold text-large">Recent Notifications</h4>
                    </CardHeader>
                    <CardBody>
                      <div className="space-y-4">
                        {notifications.map((notification) => (
                          <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-default-50 transition-colors">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              notification.type === "success" ? "bg-success" :
                              notification.type === "warning" ? "bg-warning" :
                              notification.type === "danger" ? "bg-danger" :
                              "bg-primary"
                            }`} />
                            <div className="flex-1">
                              <p className="font-medium text-sm">{notification.title}</p>
                              <p className="text-xs text-default-500">{notification.message}</p>
                              <p className="text-xs text-default-400 mt-1">{notification.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardBody>
                  </Card>
                </div>
              </div>
            </Tab>

            <Tab key="meetings" title="Meetings">
              <div className="space-y-6 mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="flex items-center justify-between">
                      <h4 className="font-bold text-large">Today's Meetings</h4>
                      <Button size="sm" color="primary" startContent={<Icon icon="lucide:plus" />}>
                        Schedule Meeting
                      </Button>
                    </CardHeader>
                    <CardBody>
                      <div className="space-y-4">
                        {meetings.map((meeting) => (
                          <div key={meeting.id} className="flex items-center gap-4 p-4 rounded-lg border border-divider hover:bg-default-50 transition-colors">
                            <div className={`p-3 rounded-full ${
                              meeting.type === "daily" ? "bg-primary/10 text-primary" :
                              meeting.type === "planning" ? "bg-success/10 text-success" :
                              meeting.type === "client" ? "bg-warning/10 text-warning" :
                              "bg-danger/10 text-danger"
                            }`}>
                              <Icon 
                                icon={
                                  meeting.type === "daily" ? "lucide:users" :
                                  meeting.type === "planning" ? "lucide:calendar" :
                                  meeting.type === "client" ? "lucide:user-check" :
                                  "lucide:refresh-cw"
                                } 
                                className="text-lg" 
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h5 className="font-semibold text-sm">{meeting.title}</h5>
                                <Chip 
                                  size="sm" 
                                  color={meeting.status === "upcoming" ? "primary" : "success"}
                                  variant="flat"
                                >
                                  {meeting.status}
                                </Chip>
                              </div>
                              <div className="flex items-center gap-4 mt-1 text-xs text-default-500">
                                <span className="flex items-center gap-1">
                                  <Icon icon="lucide:clock" className="text-xs" />
                                  {meeting.time}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Icon icon="lucide:timer" className="text-xs" />
                                  {meeting.duration}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Icon icon="lucide:users" className="text-xs" />
                                  {meeting.attendees} people
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardBody>
                    <CardFooter>
                      <Button variant="light" color="primary" size="sm" className="w-full">
                        View All Meetings
                      </Button>
                    </CardFooter>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold text-large">Meeting Statistics</h4>
                    </CardHeader>
                    <CardBody>
                      <div className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                          <div>
                            <p className="text-sm text-default-500">Total Meetings Today</p>
                            <p className="text-2xl font-bold text-primary">4</p>
                          </div>
                          <Icon icon="lucide:calendar" className="text-2xl text-primary" />
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-success/5 rounded-lg">
                          <div>
                            <p className="text-sm text-default-500">Completed</p>
                            <p className="text-2xl font-bold text-success">1</p>
                          </div>
                          <Icon icon="lucide:check-circle" className="text-2xl text-success" />
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-warning/5 rounded-lg">
                          <div>
                            <p className="text-sm text-default-500">Upcoming</p>
                            <p className="text-2xl font-bold text-warning">3</p>
                          </div>
                          <Icon icon="lucide:clock" className="text-2xl text-warning" />
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-danger/5 rounded-lg">
                          <div>
                            <p className="text-sm text-default-500">Total Attendees</p>
                            <p className="text-2xl font-bold text-danger">40</p>
                          </div>
                          <Icon icon="lucide:users" className="text-2xl text-danger" />
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                </div>
              </div>
            </Tab>

          </Tabs>
        </CardBody>
      </Card>

      {/* Add Event Modal */}
      <Modal isOpen={isAddEventModalOpen} onOpenChange={setIsAddEventModalOpen} placement="center" size="lg">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">Add New Event</h3>
                <p className="text-sm text-default-500">Fill in the details to create a new event.</p>
              </ModalHeader>
              <ModalBody>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Event Title"
                    placeholder="Enter event title"
                    value={eventForm.title}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, title: value }))}
                    variant="bordered"
                  />
                  <Select
                    label="Event Type"
                    placeholder="Select event type"
                    selectedKeys={[eventForm.type]}
                    onSelectionChange={(keys) => setEventForm(prev => ({ ...prev, type: Array.from(keys)[0] as string }))}
                    variant="bordered"
                  >
                    <SelectItem key="meeting">Meeting</SelectItem>
                    <SelectItem key="planning">Planning</SelectItem>
                    <SelectItem key="client">Client Review</SelectItem>
                    <SelectItem key="event">Event</SelectItem>
                    <SelectItem key="review">Review</SelectItem>
                    <SelectItem key="deadline">Deadline</SelectItem>
                    <SelectItem key="training">Training</SelectItem>
                    <SelectItem key="holiday">Holiday</SelectItem>
                  </Select>
                  <Input
                    label="Start Date & Time"
                    type="datetime-local"
                    value={new Date(eventForm.start).toISOString().slice(0, 16)}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, start: new Date(value) }))}
                    variant="bordered"
                  />
                  <Input
                    label="End Date & Time"
                    type="datetime-local"
                    value={new Date(eventForm.end).toISOString().slice(0, 16)}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, end: new Date(value) }))}
                    variant="bordered"
                  />
                  <Input
                    label="Location"
                    placeholder="e.g., Conference Room B"
                    value={eventForm.location}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, location: value }))}
                    variant="bordered"
                  />
                  <Input
                    label="Organizer"
                    placeholder="e.g., HR Department"
                    value={eventForm.organizer}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, organizer: value }))}
                    variant="bordered"
                  />
                  <Input
                    label="Attendees"
                    type="number"
                    placeholder="Number of attendees"
                    value={eventForm.attendees.toString()}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, attendees: parseInt(value) || 0 }))}
                    variant="bordered"
                  />
                  <Select
                    label="Status"
                    placeholder="Select status"
                    selectedKeys={[eventForm.status]}
                    onSelectionChange={(keys) => setEventForm(prev => ({ ...prev, status: Array.from(keys)[0] as string }))}
                    variant="bordered"
                  >
                    <SelectItem key="confirmed">Confirmed</SelectItem>
                    <SelectItem key="tentative">Tentative</SelectItem>
                    <SelectItem key="cancelled">Cancelled</SelectItem>
                  </Select>
                </div>
                <Textarea
                  label="Description"
                  placeholder="Provide event details"
                  value={eventForm.description}
                  onValueChange={(value) => setEventForm(prev => ({ ...prev, description: value }))}
                  rows={3}
                  variant="bordered"
                />
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleAddEvent}>
                  Add Event
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
