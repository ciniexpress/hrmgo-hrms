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
  Tab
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
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import '../styles/calendar.css';
    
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

const announcements = [
  { id: 1, title: "Company Holiday Notice", content: "Office will be closed on July 4th for Independence Day", priority: "high", date: "2024-07-01", read: false },
  { id: 2, title: "New Health Benefits", content: "Enhanced health insurance coverage starting August 1st", priority: "medium", date: "2024-06-28", read: true },
  { id: 3, title: "Remote Work Policy Update", content: "Updated guidelines for remote work arrangements", priority: "medium", date: "2024-06-25", read: false },
  { id: 4, title: "Performance Review Schedule", content: "Q2 performance reviews scheduled for next week", priority: "low", date: "2024-06-20", read: true },
];

const calendarEvents = [
  { id: 1, title: "All Hands Meeting", date: "2024-07-15", time: "2:00 PM", type: "meeting", attendees: 150 },
  { id: 2, title: "Project Deadline", date: "2024-07-20", time: "5:00 PM", type: "deadline", attendees: 8 },
  { id: 3, title: "Team Building", date: "2024-07-25", time: "10:00 AM", type: "event", attendees: 50 },
  { id: 4, title: "Performance Reviews", date: "2024-07-30", time: "9:00 AM", type: "review", attendees: 25 },
];

// Calendar events for react-big-calendar - Using current dates
const getCurrentDate = () => new Date();
const currentDate = getCurrentDate();
const currentMonth = currentDate.getMonth();
const currentYear = currentDate.getFullYear();

const calendarEventsData = [
  {
    id: 1,
    title: "Daily Standup",
    start: new Date(currentYear, currentMonth, 10, 9, 0), // 10th of current month, 9:00 AM
    end: new Date(currentYear, currentMonth, 10, 9, 30), // 10th of current month, 9:30 AM
    type: "meeting",
    attendees: 8
  },
  {
    id: 2,
    title: "Sprint Planning",
    start: new Date(currentYear, currentMonth, 10, 14, 0), // 10th of current month, 2:00 PM
    end: new Date(currentYear, currentMonth, 10, 16, 0), // 10th of current month, 4:00 PM
    type: "planning",
    attendees: 12
  },
  {
    id: 3,
    title: "Client Review",
    start: new Date(currentYear, currentMonth, 11, 16, 0), // 11th of current month, 4:00 PM
    end: new Date(currentYear, currentMonth, 11, 17, 0), // 11th of current month, 5:00 PM
    type: "client",
    attendees: 5
  },
  {
    id: 4,
    title: "Team Building Event",
    start: new Date(currentYear, currentMonth, 12, 10, 0), // 12th of current month, 10:00 AM
    end: new Date(currentYear, currentMonth, 12, 12, 0), // 12th of current month, 12:00 PM
    type: "event",
    attendees: 50
  },
  {
    id: 5,
    title: "Performance Review",
    start: new Date(currentYear, currentMonth, 15, 9, 0), // 15th of current month, 9:00 AM
    end: new Date(currentYear, currentMonth, 15, 10, 0), // 15th of current month, 10:00 AM
    type: "review",
    attendees: 25
  },
  {
    id: 6,
    title: "Project Deadline",
    start: new Date(currentYear, currentMonth, 20, 17, 0), // 20th of current month, 5:00 PM
    end: new Date(currentYear, currentMonth, 20, 17, 0), // 20th of current month, 5:00 PM
    type: "deadline",
    attendees: 8
  },
  {
    id: 7,
    title: "All Hands Meeting",
    start: new Date(currentYear, currentMonth, 5, 14, 0), // 5th of current month, 2:00 PM
    end: new Date(currentYear, currentMonth, 5, 15, 0), // 5th of current month, 3:00 PM
    type: "meeting",
    attendees: 150
  },
  {
    id: 8,
    title: "HR Training Session",
    start: new Date(currentYear, currentMonth, 8, 10, 0), // 8th of current month, 10:00 AM
    end: new Date(currentYear, currentMonth, 8, 12, 0), // 8th of current month, 12:00 PM
    type: "planning",
    attendees: 30
  },
  {
    id: 9,
    title: "Quarterly Review",
    start: new Date(currentYear, currentMonth, 25, 9, 0), // 25th of current month, 9:00 AM
    end: new Date(currentYear, currentMonth, 25, 11, 0), // 25th of current month, 11:00 AM
    type: "review",
    attendees: 20
  },
  {
    id: 10,
    title: "Product Launch",
    start: new Date(currentYear, currentMonth, 30, 10, 0), // 30th of current month, 10:00 AM
    end: new Date(currentYear, currentMonth, 30, 12, 0), // 30th of current month, 12:00 PM
    type: "event",
    attendees: 100
  }
];

const localizer = momentLocalizer(moment);
    
    export default function Dashboard() {
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = React.useState("overview");
  const [calendarView, setCalendarView] = React.useState("month");
  const [selectedEvent, setSelectedEvent] = React.useState(null);
  const [isEventModalOpen, setIsEventModalOpen] = React.useState(false);
  
  // Debug: Log events to console
  React.useEffect(() => {
    console.log('Calendar Events Data:', calendarEventsData);
    console.log('Current Date:', new Date());
    console.log('Current Month:', currentMonth, 'Current Year:', currentYear);
  }, []);

  const handleEventSelect = (event) => {
    setSelectedEvent(event);
    setIsEventModalOpen(true);
  };

  const handleCloseEventModal = () => {
    setSelectedEvent(null);
    setIsEventModalOpen(false);
  };
  
      return (
    <div className="space-y-8 p-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-default-500">Welcome back, {user?.name || 'User'}! Here's what's happening today.</p>
            </div>
            <div className="flex gap-2">
          <Dropdown>
            <DropdownTrigger>
              <Button variant="flat" endContent={<Icon icon="lucide:chevron-down" />}>
                <Icon icon="lucide:calendar" />
                Last 30 days
              </Button>
            </DropdownTrigger>
            <DropdownMenu aria-label="Time period selection">
              <DropdownItem key="7days">Last 7 days</DropdownItem>
              <DropdownItem key="30days">Last 30 days</DropdownItem>
              <DropdownItem key="90days">Last 90 days</DropdownItem>
              <DropdownItem key="1year">Last year</DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <Button color="primary" startContent={<Icon icon="lucide:download" />}>
            Export Report
              </Button>
            </div>
          </div>
          
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-primary">
                <CardBody className="flex flex-row items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
                    <Icon icon="lucide:users" className="text-2xl text-primary" />
                  </div>
            <div className="flex-1">
              <p className="text-default-500 text-sm">Total Employees</p>
                    <h3 className="text-2xl font-bold">152</h3>
              <div className="flex items-center gap-2 mt-1">
                <Icon icon="lucide:trending-up" className="text-success text-sm" />
                <span className="text-success text-xs">+2.5% from last month</span>
              </div>
                  </div>
                </CardBody>
              </Card>
            
        <Card className="border-l-4 border-l-success">
                <CardBody className="flex flex-row items-center gap-4">
            <div className="p-3 rounded-xl bg-success/10">
                    <Icon icon="lucide:check-circle" className="text-2xl text-success" />
                  </div>
            <div className="flex-1">
              <p className="text-default-500 text-sm">Present Today</p>
                    <h3 className="text-2xl font-bold">142</h3>
              <div className="flex items-center gap-2 mt-1">
                <Icon icon="lucide:trending-up" className="text-success text-sm" />
                <span className="text-success text-xs">93.4% attendance rate</span>
              </div>
                  </div>
                </CardBody>
              </Card>
            
        <Card className="border-l-4 border-l-warning">
                <CardBody className="flex flex-row items-center gap-4">
            <div className="p-3 rounded-xl bg-warning/10">
              <Icon icon="lucide:calendar-off" className="text-2xl text-warning" />
                  </div>
            <div className="flex-1">
              <p className="text-default-500 text-sm">On Leave</p>
                    <h3 className="text-2xl font-bold">7</h3>
              <div className="flex items-center gap-2 mt-1">
                <Icon icon="lucide:minus" className="text-warning text-sm" />
                <span className="text-warning text-xs">4.6% of workforce</span>
              </div>
                  </div>
                </CardBody>
              </Card>
            
        <Card className="border-l-4 border-l-danger">
                <CardBody className="flex flex-row items-center gap-4">
            <div className="p-3 rounded-xl bg-danger/10">
                    <Icon icon="lucide:briefcase" className="text-2xl text-danger" />
                  </div>
            <div className="flex-1">
              <p className="text-default-500 text-sm">Open Positions</p>
                    <h3 className="text-2xl font-bold">12</h3>
              <div className="flex items-center gap-2 mt-1">
                <Icon icon="lucide:trending-up" className="text-danger text-sm" />
                <span className="text-danger text-xs">+3 from last month</span>
              </div>
                  </div>
                </CardBody>
              </Card>
          </div>
          
      {/* Dashboard Tabs */}
      <Card>
        <CardBody>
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
              <CardHeader className="pb-0 pt-4 px-4 flex-col items-start">
                      <div className="flex items-center justify-between w-full">
                        <div>
                <h4 className="font-bold text-large">Attendance Overview</h4>
                          <p className="text-default-500 text-small">Weekly attendance breakdown</p>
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
              <CardBody className="overflow-visible py-2">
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
              <CardHeader className="pb-0 pt-4 px-4 flex-col items-start">
                      <div className="flex items-center justify-between w-full">
                        <div>
                          <h4 className="font-bold text-large">Payroll Analytics</h4>
                          <p className="text-default-500 text-small">Monthly payroll breakdown</p>
                        </div>
                        <Badge content="Live" color="success" variant="flat" size="sm">
                          <Icon icon="lucide:activity" className="text-success" />
                        </Badge>
                      </div>
              </CardHeader>
              <CardBody className="overflow-visible py-2">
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
              <CardHeader className="pb-0 pt-4 px-4 flex-col items-start">
                <h4 className="font-bold text-large">Department Distribution</h4>
                      <p className="text-default-500 text-small">Employee count by department</p>
              </CardHeader>
                    <CardBody className="overflow-visible py-2">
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
                        <Badge content="4" color="primary" variant="flat" size="sm" />
                      </div>
              </CardHeader>
              <CardBody className="px-2">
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
              <CardFooter>
                      <Button variant="light" color="primary" size="sm" className="w-full">
                        View All Employees
                      </Button>
              </CardFooter>
            </Card>
            
            {/* Upcoming Events */}
            <Card>
              <CardHeader className="pb-0 pt-4 px-4 flex-col items-start">
                      <div className="flex items-center justify-between w-full">
                        <div>
                <h4 className="font-bold text-large">Upcoming Events</h4>
                <p className="text-default-500 text-small">Schedule for this week</p>
                        </div>
                        <Button isIconOnly variant="light" size="sm">
                          <Icon icon="lucide:plus" />
                        </Button>
                      </div>
              </CardHeader>
              <CardBody>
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
                        <p className="text-xs text-default-500">{event.date}</p>
                              <p className="text-xs text-default-400">{event.attendees} attendees</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
              <CardFooter>
                      <Button variant="light" color="primary" size="sm" className="w-full">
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

            <Tab key="calendar" title="Calendar">
              <div className="space-y-6 mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2">
                    <CardHeader className="flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-large">Calendar View</h4>
                        <p className="text-xs text-default-500">{calendarEventsData.length} events scheduled</p>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant={calendarView === "month" ? "solid" : "flat"}
                          color={calendarView === "month" ? "primary" : "default"}
                          onPress={() => setCalendarView("month")}
                        >
                          Month
                        </Button>
                        <Button 
                          size="sm" 
                          variant={calendarView === "week" ? "solid" : "flat"}
                          color={calendarView === "week" ? "primary" : "default"}
                          onPress={() => setCalendarView("week")}
                        >
                          Week
                        </Button>
                        <Button 
                          size="sm" 
                          variant={calendarView === "day" ? "solid" : "flat"}
                          color={calendarView === "day" ? "primary" : "default"}
                          onPress={() => setCalendarView("day")}
                        >
                          Day
                        </Button>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <div className="h-96">
                        <Calendar
                          localizer={localizer}
                          events={calendarEventsData}
                          startAccessor="start"
                          endAccessor="end"
                          view={calendarView}
                          views={['month', 'week', 'day']}
                          onView={(view) => setCalendarView(view)}
                          style={{ height: '100%' }}
                          eventPropGetter={(event) => {
                            let backgroundColor = '#0070F3';
                            let borderColor = '#0070F3';
                            
                            switch (event.type) {
                              case 'meeting':
                                backgroundColor = '#0070F3';
                                borderColor = '#0070F3';
                                break;
                              case 'planning':
                                backgroundColor = '#00C49F';
                                borderColor = '#00C49F';
                                break;
                              case 'client':
                                backgroundColor = '#F5A524';
                                borderColor = '#F5A524';
                                break;
                              case 'event':
                                backgroundColor = '#F31260';
                                borderColor = '#F31260';
                                break;
                              case 'review':
                                backgroundColor = '#8884D8';
                                borderColor = '#8884D8';
                                break;
                              case 'deadline':
                                backgroundColor = '#FF6B6B';
                                borderColor = '#FF6B6B';
                                break;
                              default:
                                backgroundColor = '#0070F3';
                                borderColor = '#0070F3';
                            }
                            
                            return {
                              style: {
                                backgroundColor,
                                borderColor,
                                color: 'white',
                                borderRadius: '6px',
                                border: 'none',
                                fontSize: '11px',
                                padding: '4px 6px',
                                fontWeight: '600',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                minHeight: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                cursor: 'pointer'
                              }
                            };
                          }}
                          components={{
                            event: ({ event }) => (
                              <div 
                                className="text-xs font-semibold truncate text-white cursor-pointer"
                                onClick={() => handleEventSelect(event)}
                              >
                                {event.title}
                              </div>
                            )
                          }}
                          onSelectEvent={handleEventSelect}
                          onSelectSlot={(slotInfo) => {
                            console.log('Selected slot:', slotInfo);
                          }}
                          selectable
                          step={15}
                          timeslots={2}
                        />
                      </div>
                    </CardBody>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold text-large">Upcoming Events</h4>
                    </CardHeader>
                    <CardBody>
                      <div className="space-y-4">
                        {calendarEvents.map((event) => (
                          <div key={event.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-default-50 transition-colors">
                            <div className={`p-2 rounded-full ${
                              event.type === "meeting" ? "bg-primary/10 text-primary" :
                              event.type === "deadline" ? "bg-danger/10 text-danger" :
                              event.type === "event" ? "bg-success/10 text-success" :
                              "bg-warning/10 text-warning"
                            }`}>
                              <Icon 
                                icon={
                                  event.type === "meeting" ? "lucide:users" :
                                  event.type === "deadline" ? "lucide:alert-circle" :
                                  event.type === "event" ? "lucide:calendar" :
                                  "lucide:clipboard-check"
                                } 
                                className="text-sm" 
                              />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-sm">{event.title}</p>
                              <p className="text-xs text-default-500">{event.date}</p>
                              <p className="text-xs text-default-400">{event.time} • {event.attendees} attendees</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardBody>
                    <CardFooter>
                      <Button variant="light" color="primary" size="sm" className="w-full">
                        View Full Calendar
                      </Button>
              </CardFooter>
            </Card>
                  
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold text-large">Event Types</h4>
                    </CardHeader>
                    <CardBody>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded bg-primary"></div>
                          <span className="text-sm text-default-600">Meetings</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded bg-success"></div>
                          <span className="text-sm text-default-600">Planning</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded bg-warning"></div>
                          <span className="text-sm text-default-600">Client Reviews</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded bg-danger"></div>
                          <span className="text-sm text-default-600">Events</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded bg-secondary"></div>
                          <span className="text-sm text-default-600">Reviews</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded bg-red-500"></div>
                          <span className="text-sm text-default-600">Deadlines</span>
                        </div>
                      </div>
                    </CardBody>
            </Card>
          </div>
              </div>
            </Tab>

            <Tab key="announcements" title="Announcements">
              <div className="space-y-6 mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="flex items-center justify-between">
                      <h4 className="font-bold text-large">Company Announcements</h4>
                      <Button size="sm" color="primary" startContent={<Icon icon="lucide:plus" />}>
                        New Announcement
                      </Button>
                    </CardHeader>
                    <CardBody>
                      <div className="space-y-4">
                        {announcements.map((announcement) => (
                          <div key={announcement.id} className={`p-4 rounded-lg border transition-colors ${
                            announcement.read ? "bg-default-50 border-divider" : "bg-primary/5 border-primary/20"
                          }`}>
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <h5 className="font-semibold text-sm">{announcement.title}</h5>
                                <Chip 
                                  size="sm" 
                                  color={
                                    announcement.priority === "high" ? "danger" :
                                    announcement.priority === "medium" ? "warning" : "default"
                                  }
                                  variant="flat"
                                >
                                  {announcement.priority}
                                </Chip>
                                {!announcement.read && (
                                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                                )}
                              </div>
                              <span className="text-xs text-default-400">{announcement.date}</span>
                            </div>
                            <p className="text-sm text-default-600 mb-2">{announcement.content}</p>
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="light">
                                <Icon icon="lucide:eye" className="text-xs" />
                                Read More
                              </Button>
                              <Button size="sm" variant="light">
                                <Icon icon="lucide:share" className="text-xs" />
                                Share
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardBody>
                    <CardFooter>
                      <Button variant="light" color="primary" size="sm" className="w-full">
                        View All Announcements
                      </Button>
                    </CardFooter>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold text-large">Announcement Statistics</h4>
                    </CardHeader>
                    <CardBody>
                      <div className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                          <div>
                            <p className="text-sm text-default-500">Total Announcements</p>
                            <p className="text-2xl font-bold text-primary">24</p>
                          </div>
                          <Icon icon="lucide:megaphone" className="text-2xl text-primary" />
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-warning/5 rounded-lg">
                          <div>
                            <p className="text-sm text-default-500">Unread</p>
                            <p className="text-2xl font-bold text-warning">2</p>
                          </div>
                          <Icon icon="lucide:mail" className="text-2xl text-warning" />
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-danger/5 rounded-lg">
                          <div>
                            <p className="text-sm text-default-500">High Priority</p>
                            <p className="text-2xl font-bold text-danger">1</p>
                          </div>
                          <Icon icon="lucide:alert-triangle" className="text-2xl text-danger" />
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-success/5 rounded-lg">
                          <div>
                            <p className="text-sm text-default-500">This Month</p>
                            <p className="text-2xl font-bold text-success">8</p>
                          </div>
                          <Icon icon="lucide:calendar" className="text-2xl text-success" />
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

      {/* Event Preview Modal */}
      <Modal 
        isOpen={isEventModalOpen} 
        onOpenChange={setIsEventModalOpen}
        placement="center"
        size="md"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${
                    selectedEvent?.type === "meeting" ? "bg-primary/10 text-primary" :
                    selectedEvent?.type === "planning" ? "bg-success/10 text-success" :
                    selectedEvent?.type === "client" ? "bg-warning/10 text-warning" :
                    selectedEvent?.type === "event" ? "bg-danger/10 text-danger" :
                    selectedEvent?.type === "review" ? "bg-secondary/10 text-secondary" :
                    "bg-primary/10 text-primary"
                  }`}>
                    <Icon 
                      icon={
                        selectedEvent?.type === "meeting" ? "lucide:users" :
                        selectedEvent?.type === "planning" ? "lucide:calendar" :
                        selectedEvent?.type === "client" ? "lucide:user-check" :
                        selectedEvent?.type === "event" ? "lucide:calendar" :
                        selectedEvent?.type === "review" ? "lucide:clipboard-check" :
                        "lucide:alert-circle"
                      } 
                      className="text-lg" 
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{selectedEvent?.title}</h3>
                    <p className="text-sm text-default-500 capitalize">{selectedEvent?.type} Event</p>
                  </div>
                </div>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Icon icon="lucide:calendar" className="text-default-400" />
                      <div>
                        <p className="text-sm font-medium">Date</p>
                        <p className="text-sm text-default-500">
                          {selectedEvent && moment(selectedEvent.start).format('MMMM DD, YYYY')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Icon icon="lucide:clock" className="text-default-400" />
                      <div>
                        <p className="text-sm font-medium">Time</p>
                        <p className="text-sm text-default-500">
                          {selectedEvent && moment(selectedEvent.start).format('h:mm A')} - {selectedEvent && moment(selectedEvent.end).format('h:mm A')}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:users" className="text-default-400" />
                    <div>
                      <p className="text-sm font-medium">Attendees</p>
                      <p className="text-sm text-default-500">{selectedEvent?.attendees} people</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:clock" className="text-default-400" />
                    <div>
                      <p className="text-sm font-medium">Duration</p>
                      <p className="text-sm text-default-500">
                        {selectedEvent && moment(selectedEvent.end).diff(moment(selectedEvent.start), 'minutes')} minutes
                      </p>
                    </div>
                  </div>
                  
                  <Divider />
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Event Details</p>
                    <p className="text-sm text-default-600">
                      This is a {selectedEvent?.type} event scheduled for {selectedEvent && moment(selectedEvent.start).format('MMMM DD, YYYY')} 
                      from {selectedEvent && moment(selectedEvent.start).format('h:mm A')} to {selectedEvent && moment(selectedEvent.end).format('h:mm A')}.
                      {selectedEvent?.attendees} people are expected to attend.
                    </p>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="primary" onPress={onClose}>
                  Join Event
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}