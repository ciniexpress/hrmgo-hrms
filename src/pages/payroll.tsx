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
      Input,
      Dropdown,
      DropdownTrigger,
      DropdownMenu,
      DropdownItem,
      Pagination,
      Modal,
      ModalContent,
      ModalHeader,
      ModalBody,
      ModalFooter,
      useDisclosure,
      addToast
    } from "@heroui/react";
    import { Icon } from "@iconify/react";
    import { motion } from "framer-motion";
    
    // Sample payroll data
    const payrollData = [
      { 
        id: 1, 
        employeeId: "EMP001", 
        employeeName: "Tony Reichert", 
        designation: "CEO",
        month: "July",
        year: "2023",
        basicSalary: 10000,
        allowances: 2000,
        deductions: 1200,
        netSalary: 10800,
        status: "paid",
        paymentDate: "2023-07-30",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=1"
      },
      { 
        id: 2, 
        employeeId: "EMP002", 
        employeeName: "Zoey Lang", 
        designation: "Tech Lead",
        month: "July",
        year: "2023",
        basicSalary: 7500,
        allowances: 1500,
        deductions: 900,
        netSalary: 8100,
        status: "paid",
        paymentDate: "2023-07-30",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=2"
      },
      { 
        id: 3, 
        employeeId: "EMP003", 
        employeeName: "Jane Doe", 
        designation: "Designer",
        month: "July",
        year: "2023",
        basicSalary: 6000,
        allowances: 1000,
        deductions: 700,
        netSalary: 6300,
        status: "pending",
        paymentDate: null,
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=3"
      },
      { 
        id: 4, 
        employeeId: "EMP004", 
        employeeName: "William Smith", 
        designation: "HR Manager",
        month: "July",
        year: "2023",
        basicSalary: 7000,
        allowances: 1200,
        deductions: 850,
        netSalary: 7350,
        status: "paid",
        paymentDate: "2023-07-30",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=4"
      },
      { 
        id: 5, 
        employeeId: "EMP005", 
        employeeName: "Emma Wilson", 
        designation: "Accountant",
        month: "July",
        year: "2023",
        basicSalary: 5500,
        allowances: 900,
        deductions: 650,
        netSalary: 5750,
        status: "pending",
        paymentDate: null,
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=5"
      },
      { 
        id: 6, 
        employeeId: "EMP006", 
        employeeName: "Michael Brown", 
        designation: "Operations Manager",
        month: "July",
        year: "2023",
        basicSalary: 7200,
        allowances: 1300,
        deductions: 880,
        netSalary: 7620,
        status: "paid",
        paymentDate: "2023-07-30",
        avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=6"
      },
    ];
    
    const statusColorMap = {
      paid: "success",
      pending: "warning",
      processing: "primary",
      failed: "danger",
    };
    
    export default function Payroll() {
      const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
      const [page, setPage] = React.useState(1);
      const [searchQuery, setSearchQuery] = React.useState("");
      const [selectedStatus, setSelectedStatus] = React.useState("all");
      const [selectedPayroll, setSelectedPayroll] = React.useState(null);
      
      const rowsPerPage = 5;
      
      // Filter payroll data based on search and filters
      const filteredPayroll = React.useMemo(() => {
        return payrollData.filter(payroll => {
          // Search filter
          const matchesSearch = 
            payroll.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            payroll.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
            payroll.designation.toLowerCase().includes(searchQuery.toLowerCase());
          
          // Status filter
          const matchesStatus = 
            selectedStatus === "all" || 
            payroll.status.toLowerCase() === selectedStatus.toLowerCase();
          
          return matchesSearch && matchesStatus;
        });
      }, [searchQuery, selectedStatus]);
      
      // Calculate pagination
      const pages = Math.ceil(filteredPayroll.length / rowsPerPage);
      const items = React.useMemo(() => {
        const start = (page - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        
        return filteredPayroll.slice(start, end);
      }, [page, filteredPayroll]);
      
      // Get unique statuses for filter
      const statuses = React.useMemo(() => {
        return ["all", ...new Set(payrollData.map(payroll => payroll.status.toLowerCase()))];
      }, []);
      
      const handleViewPayslip = (payroll) => {
        setSelectedPayroll(payroll);
        onOpen();
      };
      
      const handleProcessPayroll = () => {
        addToast({
          title: "Payroll Processed",
          description: "Payroll has been processed successfully",
          color: "success",
        });
      };
      
      const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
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
              <h1 className="text-2xl font-bold">Payroll</h1>
              <p className="text-default-500">Manage employee salaries and payslips</p>
            </div>
            <div className="flex gap-2">
              <Button color="primary" startContent={<Icon icon="lucide:credit-card" />} onPress={handleProcessPayroll}>
                Process Payroll
              </Button>
              <Button variant="flat" startContent={<Icon icon="lucide:download" />}>
                Export
              </Button>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
              <Card className="shadow-sm">
                <CardBody className="flex flex-row items-center gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Icon icon="lucide:dollar-sign" className="text-2xl text-primary" />
                  </div>
                  <div>
                    <p className="text-default-500">Total Payroll</p>
                    <h3 className="text-2xl font-bold">$45,920</h3>
                    <p className="text-primary text-xs flex items-center">
                      <Icon icon="lucide:trending-up" className="mr-1" />
                      July 2023
                    </p>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
            
            <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
              <Card className="shadow-sm">
                <CardBody className="flex flex-row items-center gap-4">
                  <div className="p-3 rounded-full bg-success/10">
                    <Icon icon="lucide:check-circle" className="text-2xl text-success" />
                  </div>
                  <div>
                    <p className="text-default-500">Paid</p>
                    <h3 className="text-2xl font-bold">$33,870</h3>
                    <p className="text-success text-xs flex items-center">
                      <Icon icon="lucide:trending-up" className="mr-1" />
                      74% of total
                    </p>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
            
            <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
              <Card className="shadow-sm">
                <CardBody className="flex flex-row items-center gap-4">
                  <div className="p-3 rounded-full bg-warning/10">
                    <Icon icon="lucide:clock" className="text-2xl text-warning" />
                  </div>
                  <div>
                    <p className="text-default-500">Pending</p>
                    <h3 className="text-2xl font-bold">$12,050</h3>
                    <p className="text-warning text-xs flex items-center">
                      <Icon icon="lucide:minus" className="mr-1" />
                      26% of total
                    </p>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
            
            <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
              <Card className="shadow-sm">
                <CardBody className="flex flex-row items-center gap-4">
                  <div className="p-3 rounded-full bg-danger/10">
                    <Icon icon="lucide:alert-triangle" className="text-2xl text-danger" />
                  </div>
                  <div>
                    <p className="text-default-500">Tax Deductions</p>
                    <h3 className="text-2xl font-bold">$5,180</h3>
                    <p className="text-danger text-xs flex items-center">
                      <Icon icon="lucide:trending-down" className="mr-1" />
                      11% of total
                    </p>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </div>
          
          <Card className="shadow-sm">
            <CardHeader className="flex flex-col sm:flex-row gap-4 justify-between">
              <Input
                isClearable
                placeholder="Search by name, ID or designation..."
                startContent={<Icon icon="lucide:search" className="text-default-400" />}
                value={searchQuery}
                onValueChange={setSearchQuery}
                className="w-full sm:max-w-[44%]"
              />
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
                aria-label="Payroll table"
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
                  <TableColumn>PERIOD</TableColumn>
                  <TableColumn>BASIC SALARY</TableColumn>
                  <TableColumn>ALLOWANCES</TableColumn>
                  <TableColumn>DEDUCTIONS</TableColumn>
                  <TableColumn>NET SALARY</TableColumn>
                  <TableColumn>STATUS</TableColumn>
                  <TableColumn>ACTIONS</TableColumn>
                </TableHeader>
                <TableBody emptyContent="No payroll data found">
                  {items.map((payroll) => (
                    <TableRow key={payroll.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar src={payroll.avatar} size="sm" />
                          <div>
                            <p className="text-sm font-medium">{payroll.employeeName}</p>
                            <p className="text-xs text-default-500">{payroll.designation}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{payroll.month} {payroll.year}</TableCell>
                      <TableCell>{formatCurrency(payroll.basicSalary)}</TableCell>
                      <TableCell>{formatCurrency(payroll.allowances)}</TableCell>
                      <TableCell>{formatCurrency(payroll.deductions)}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(payroll.netSalary)}</TableCell>
                      <TableCell>
                        <Chip 
                          size="sm" 
                          color={statusColorMap[payroll.status]}
                          variant="flat"
                        >
                          {payroll.status}
                        </Chip>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="flat" 
                            color="primary"
                            onPress={() => handleViewPayslip(payroll)}
                          >
                            View Payslip
                          </Button>
                          {payroll.status === "pending" && (
                            <Button 
                              size="sm" 
                              variant="flat" 
                              color="success"
                              startContent={<Icon icon="lucide:credit-card" />}
                            >
                              Pay
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardBody>
          </Card>
          
          {/* Payslip Modal */}
          <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="lg">
            <ModalContent>
              {(onClose) => (
                <>
                  <ModalHeader className="flex flex-col gap-1">
                    Payslip - {selectedPayroll?.month} {selectedPayroll?.year}
                  </ModalHeader>
                  <ModalBody>
                    {selectedPayroll && (
                      <div className="space-y-6">
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="text-xl font-bold">HRMGO Inc.</h3>
                            <p className="text-sm text-default-500">123 Business Avenue, Suite 100</p>
                            <p className="text-sm text-default-500">New York, NY 10001</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm">Payslip #: PS-{selectedPayroll.id.toString().padStart(4, '0')}</p>
                            <p className="text-sm">Date: {selectedPayroll.paymentDate || 'Pending'}</p>
                          </div>
                        </div>
                        
                        <div className="border-t border-b border-divider py-4">
                          <div className="flex items-center gap-4 mb-4">
                            <Avatar src={selectedPayroll.avatar} size="lg" />
                            <div>
                              <h4 className="text-lg font-semibold">{selectedPayroll.employeeName}</h4>
                              <p className="text-sm text-default-500">{selectedPayroll.employeeId} | {selectedPayroll.designation}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <h5 className="font-semibold mb-2">Earnings</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span>Basic Salary</span>
                                <span>{formatCurrency(selectedPayroll.basicSalary)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>House Rent Allowance</span>
                                <span>{formatCurrency(selectedPayroll.allowances * 0.4)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Transport Allowance</span>
                                <span>{formatCurrency(selectedPayroll.allowances * 0.3)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Medical Allowance</span>
                                <span>{formatCurrency(selectedPayroll.allowances * 0.3)}</span>
                              </div>
                              <div className="flex justify-between font-semibold border-t border-divider pt-2">
                                <span>Total Earnings</span>
                                <span>{formatCurrency(selectedPayroll.basicSalary + selectedPayroll.allowances)}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <h5 className="font-semibold mb-2">Deductions</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span>Income Tax</span>
                                <span>{formatCurrency(selectedPayroll.deductions * 0.6)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Provident Fund</span>
                                <span>{formatCurrency(selectedPayroll.deductions * 0.3)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Professional Tax</span>
                                <span>{formatCurrency(selectedPayroll.deductions * 0.1)}</span>
                              </div>
                              <div className="h-[24px]"></div>
                              <div className="flex justify-between font-semibold border-t border-divider pt-2">
                                <span>Total Deductions</span>
                                <span>{formatCurrency(selectedPayroll.deductions)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-primary-50 p-4 rounded-lg">
                          <div className="flex justify-between font-bold text-lg">
                            <span>Net Salary</span>
                            <span>{formatCurrency(selectedPayroll.netSalary)}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </ModalBody>
                  <ModalFooter>
                    <Button variant="flat" onPress={onClose}>
                      Close
                    </Button>
                    <Button 
                      color="primary" 
                      startContent={<Icon icon="lucide:download" />}
                    >
                      Download PDF
                    </Button>
                  </ModalFooter>
                </>
              )}
            </ModalContent>
          </Modal>
        </motion.div>
      );
    }