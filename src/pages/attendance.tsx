import React from "react";
    import { 
      Card, 
      CardBody, 
      CardHeader,
      Button,
      Table,
      TableHeader,
      TableColumn,
      TableBody,
      TableRow,
      TableCell,
      Avatar,
      Chip,
      Input,
      Dropdown,
      DropdownTrigger,
      DropdownMenu,
      DropdownItem,
      Pagination,
      DatePicker,
      addToast
    } from "@heroui/react";
    import { Icon } from "@iconify/react";
    import { motion } from "framer-motion";
    import { parseDate } from "@internationalized/date";
    import { useDateFormatter } from "@react-aria/i18n";
    
    const formatDate = (dateString) => {
      const formatter = useDateFormatter({ dateStyle: 'medium' });
      return formatter.format(new Date(dateString));
    };
    
    // Sample attendance data
    const attendanceRecords = [
      { 
        id: 1, 
        employeeId: "EMP001", 
        employeeName: "Tony Reichert", 
        date: "2023-07-10", 
        checkIn: "09:00 AM", 
        checkOut: "06:00 PM", 
        status: "present",
        workHours: "9h 0m",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=1"
      },
      { 
        id: 2, 
        employeeId: "EMP002", 
        employeeName: "Zoey Lang", 
        date: "2023-07-10", 
        checkIn: "09:15 AM", 
        checkOut: "06:30 PM", 
        status: "present",
        workHours: "9h 15m",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=2"
      },
      { 
        id: 3, 
        employeeId: "EMP003", 
        employeeName: "Jane Doe", 
        date: "2023-07-10", 
        checkIn: "08:45 AM", 
        checkOut: "05:45 PM", 
        status: "present",
        workHours: "9h 0m",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=3"
      },
      { 
        id: 4, 
        employeeId: "EMP004", 
        employeeName: "William Smith", 
        date: "2023-07-10", 
        checkIn: "09:30 AM", 
        checkOut: "06:15 PM", 
        status: "late",
        workHours: "8h 45m",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=4"
      },
      { 
        id: 5, 
        employeeId: "EMP005", 
        employeeName: "Emma Wilson", 
        date: "2023-07-10", 
        checkIn: "-", 
        checkOut: "-", 
        status: "absent",
        workHours: "0h 0m",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=5"
      },
      { 
        id: 6, 
        employeeId: "EMP006", 
        employeeName: "Michael Brown", 
        date: "2023-07-10", 
        checkIn: "-", 
        checkOut: "-", 
        status: "leave",
        workHours: "0h 0m",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=6"
      },
      { 
        id: 7, 
        employeeId: "EMP007", 
        employeeName: "Olivia Johnson", 
        date: "2023-07-10", 
        checkIn: "09:05 AM", 
        checkOut: "06:10 PM", 
        status: "present",
        workHours: "9h 5m",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=7"
      },
    ];
    
    const statusColorMap = {
      present: "success",
      late: "warning",
      absent: "danger",
      leave: "primary",
    };
    
    export default function Attendance() {
      const [page, setPage] = React.useState(1);
      const [searchQuery, setSearchQuery] = React.useState("");
      const [selectedDate, setSelectedDate] = React.useState(parseDate("2023-07-10"));
      const [selectedStatus, setSelectedStatus] = React.useState("all");
      
      const rowsPerPage = 5;
      
      // Filter attendance records based on search and filters
      const filteredRecords = React.useMemo(() => {
        return attendanceRecords.filter(record => {
          // Search filter
          const matchesSearch = 
            record.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            record.employeeId.toLowerCase().includes(searchQuery.toLowerCase());
          
          // Status filter
          const matchesStatus = 
            selectedStatus === "all" || 
            record.status.toLowerCase() === selectedStatus.toLowerCase();
          
          return matchesSearch && matchesStatus;
        });
      }, [searchQuery, selectedStatus]);
      
      // Calculate pagination
      const pages = Math.ceil(filteredRecords.length / rowsPerPage);
      const items = React.useMemo(() => {
        const start = (page - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        
        return filteredRecords.slice(start, end);
      }, [page, filteredRecords]);
      
      // Get unique statuses for filter
      const statuses = React.useMemo(() => {
        return ["all", ...new Set(attendanceRecords.map(record => record.status.toLowerCase()))];
      }, []);
      
      const handleMarkAttendance = () => {
        addToast({
          title: "Attendance Marked",
          description: "Attendance has been marked successfully",
          color: "success",
        });
      };
      
      return (
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Attendance</h1>
              <p className="text-default-500">Track employee attendance and working hours</p>
            </div>
            <div className="flex gap-2">
              <Button color="primary" startContent={<Icon icon="lucide:check-circle" />} onPress={handleMarkAttendance}>
                Mark Attendance
              </Button>
              <Button variant="flat" startContent={<Icon icon="lucide:upload" />}>
                Import
              </Button>
              <Button variant="flat" startContent={<Icon icon="lucide:download" />}>
                Export
              </Button>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="shadow-sm">
              <CardBody className="flex flex-row items-center gap-4">
                <div className="p-3 rounded-full bg-success/10">
                  <Icon icon="lucide:check-circle" className="text-2xl text-success" />
                </div>
                <div>
                  <p className="text-default-500">Present</p>
                  <h3 className="text-2xl font-bold">142</h3>
                  <p className="text-success text-xs flex items-center">
                    <Icon icon="lucide:trending-up" className="mr-1" />
                    93.4% of total
                  </p>
                </div>
              </CardBody>
            </Card>
            
            <Card className="shadow-sm">
              <CardBody className="flex flex-row items-center gap-4">
                <div className="p-3 rounded-full bg-warning/10">
                  <Icon icon="lucide:alert-circle" className="text-2xl text-warning" />
                </div>
                <div>
                  <p className="text-default-500">Late</p>
                  <h3 className="text-2xl font-bold">3</h3>
                  <p className="text-warning text-xs flex items-center">
                    <Icon icon="lucide:minus" className="mr-1" />
                    2.0% of total
                  </p>
                </div>
              </CardBody>
            </Card>
            
            <Card className="shadow-sm">
              <CardBody className="flex flex-row items-center gap-4">
                <div className="p-3 rounded-full bg-danger/10">
                  <Icon icon="lucide:x-circle" className="text-2xl text-danger" />
                </div>
                <div>
                  <p className="text-default-500">Absent</p>
                  <h3 className="text-2xl font-bold">1</h3>
                  <p className="text-danger text-xs flex items-center">
                    <Icon icon="lucide:trending-down" className="mr-1" />
                    0.7% of total
                  </p>
                </div>
              </CardBody>
            </Card>
            
            <Card className="shadow-sm">
              <CardBody className="flex flex-row items-center gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Icon icon="lucide:calendar-off" className="text-2xl text-primary" />
                </div>
                <div>
                  <p className="text-default-500">On Leave</p>
                  <h3 className="text-2xl font-bold">6</h3>
                  <p className="text-primary text-xs flex items-center">
                    <Icon icon="lucide:minus" className="mr-1" />
                    3.9% of total
                  </p>
                </div>
              </CardBody>
            </Card>
          </div>
          
          <Card className="shadow-sm">
            <CardHeader className="flex flex-col sm:flex-row gap-4 justify-between">
              <div className="flex flex-col sm:flex-row gap-4">
                <DatePicker 
                  label="Select Date"
                  value={selectedDate}
                  onChange={setSelectedDate}
                />
                <Input
                  isClearable
                  placeholder="Search by name or ID..."
                  startContent={<Icon icon="lucide:search" className="text-default-400" />}
                  value={searchQuery}
                  onValueChange={setSearchQuery}
                  className="w-full sm:max-w-[250px]"
                />
              </div>
              <div className="flex gap-3">
                <Dropdown>
                  <DropdownTrigger>
                    <Button 
                      variant="flat" 
                      endContent={<Icon icon="lucide:chevron-down" className="text-small" />}
                    >
                      Status: {selectedStatus === "all" ? "All" : selectedStatus}
                    </Button>
                  </DropdownTrigger>
                  <DropdownMenu 
                    aria-label="Status filter"
                    onAction={(key) => setSelectedStatus(key.toString())}
                    selectedKeys={[selectedStatus]}
                    selectionMode="single"
                  >
                    {statuses.map((status) => (
                      <DropdownItem key={status} textValue={status}>
                        {status === "all" ? "All Statuses" : status.charAt(0).toUpperCase() + status.slice(1)}
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                </Dropdown>
              </div>
            </CardHeader>
            <CardBody>
              <Table 
                removeWrapper 
                aria-label="Attendance table"
                bottomContent={
                  <div className="flex w-full justify-center">
                    <Pagination
                      isCompact
                      showControls
                      showShadow
                      color="primary"
                      page={page}
                      total={pages}
                      onChange={(page) => setPage(page)}
                    />
                  </div>
                }
              >
                <TableHeader>
                  <TableColumn>EMPLOYEE</TableColumn>
                  <TableColumn>DATE</TableColumn>
                  <TableColumn>CHECK IN</TableColumn>
                  <TableColumn>CHECK OUT</TableColumn>
                  <TableColumn>WORK HOURS</TableColumn>
                  <TableColumn>STATUS</TableColumn>
                  <TableColumn>ACTIONS</TableColumn>
                </TableHeader>
                <TableBody emptyContent="No attendance records found">
                  {items.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar src={record.avatar} size="sm" />
                          <div>
                            <p className="text-sm font-medium">{record.employeeName}</p>
                            <p className="text-xs text-default-500">{record.employeeId}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(record.date)}</TableCell>
                      <TableCell>{record.checkIn}</TableCell>
                      <TableCell>{record.checkOut}</TableCell>
                      <TableCell>{record.workHours}</TableCell>
                      <TableCell>
                        <Chip 
                          size="sm" 
                          color={statusColorMap[record.status]}
                          variant="flat"
                        >
                          {record.status}
                        </Chip>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button isIconOnly size="sm" variant="light">
                            <Icon icon="lucide:edit" className="text-default-500" />
                          </Button>
                          <Button isIconOnly size="sm" variant="light">
                            <Icon icon="lucide:info" className="text-primary" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardBody>
          </Card>
        </motion.div>
      );
    }