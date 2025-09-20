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
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Tabs,
  Tab,
  Select,
  SelectItem,
  DatePicker,
  Textarea,
  Switch,
  addToast
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { employeeService } from "../services/employeeService";
import { Employee, CreateEmployeeData, EmployeeFilters } from "../types/employee";
import { parseDate } from "@internationalized/date";

// Sample departments and designations
const departments = [
  { id: "1", name: "Human Resources" },
  { id: "2", name: "Information Technology" },
  { id: "3", name: "Finance" },
  { id: "4", name: "Marketing" },
  { id: "5", name: "Operations" },
  { id: "6", name: "Sales" },
];

const designations = [
  { id: "1", name: "CEO", department_id: "1" },
  { id: "2", name: "CTO", department_id: "2" },
  { id: "3", name: "CFO", department_id: "3" },
  { id: "4", name: "CMO", department_id: "4" },
  { id: "5", name: "COO", department_id: "5" },
  { id: "6", name: "VP Sales", department_id: "6" },
  { id: "7", name: "HR Manager", department_id: "1" },
  { id: "8", name: "Senior Developer", department_id: "2" },
  { id: "9", name: "Accountant", department_id: "3" },
  { id: "10", name: "Marketing Specialist", department_id: "4" },
];

// Sample employee data
const sampleEmployees: Employee[] = [
  { 
    id: "1", 
    user_id: "1",
    company_id: "1",
    employee_id: "EMP001", 
    first_name: "Tony", 
    last_name: "Reichert",
    email: "tony.reichert@example.com",
    department_id: "1",
    designation_id: "1",
    joining_date: "2020-04-12",
    status: "active",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=1",
    created_at: "2020-04-12T00:00:00Z",
    updated_at: "2020-04-12T00:00:00Z"
  },
  { 
    id: "2", 
    user_id: "2",
    company_id: "1",
    employee_id: "EMP002", 
    first_name: "Zoey", 
    last_name: "Lang",
    email: "zoey.lang@example.com",
    department_id: "2",
    designation_id: "2",
    joining_date: "2020-06-23",
    status: "active",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=2",
    created_at: "2020-06-23T00:00:00Z",
    updated_at: "2020-06-23T00:00:00Z"
  },
  { 
    id: "3", 
    user_id: "3",
    company_id: "1",
    employee_id: "EMP003", 
    first_name: "Jane", 
    last_name: "Doe",
    email: "jane.doe@example.com",
    department_id: "4",
    designation_id: "10",
    joining_date: "2021-02-15",
    status: "active",
    avatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=3",
    created_at: "2021-02-15T00:00:00Z",
    updated_at: "2021-02-15T00:00:00Z"
  },
];

const statusColorMap = {
  active: "success",
  inactive: "default",
  on_leave: "warning",
  terminated: "danger",
};

export default function Employees() {
  const { hasPermission } = useAuth();
  const { isOpen: isCreateOpen, onOpen: onCreateOpen, onOpenChange: onCreateOpenChange } = useDisclosure();
  const { isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange } = useDisclosure();
  const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onOpenChange: onDeleteOpenChange } = useDisclosure();
  
  const [employees, setEmployees] = React.useState<Employee[]>(sampleEmployees);
  const [loading, setLoading] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedDepartment, setSelectedDepartment] = React.useState("all");
  const [selectedStatus, setSelectedStatus] = React.useState("all");
  const [selectedEmployee, setSelectedEmployee] = React.useState<Employee | null>(null);
  const [activeTab, setActiveTab] = React.useState("personal");
  
  // Form data
  const [formData, setFormData] = React.useState<CreateEmployeeData>({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    joining_date: new Date().toISOString().split('T')[0],
    department_id: "",
    designation_id: "",
    basic_salary: 0,
    payment_type: "monthly",
  });

  const rowsPerPage = 10;

  // Filter employees based on search and filters
  const filteredEmployees = React.useMemo(() => {
    return employees.filter(employee => {
      const matchesSearch = 
        `${employee.first_name} ${employee.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        employee.employee_id.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDepartment = 
        selectedDepartment === "all" || 
        employee.department_id === selectedDepartment;
      
      const matchesStatus = 
        selectedStatus === "all" || 
        employee.status === selectedStatus;
      
      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [employees, searchQuery, selectedDepartment, selectedStatus]);

  // Calculate pagination
  const pages = Math.ceil(filteredEmployees.length / rowsPerPage);
  const items = React.useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return filteredEmployees.slice(start, end);
  }, [page, filteredEmployees]);

  // Get filtered designations based on selected department
  const filteredDesignations = React.useMemo(() => {
    if (selectedDepartment === "all") return designations;
    return designations.filter(designation => designation.department_id === selectedDepartment);
  }, [selectedDepartment]);

  const handleCreateEmployee = async () => {
    if (!formData.first_name || !formData.last_name || !formData.email) {
      addToast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        color: "danger",
      });
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newEmployee: Employee = {
        id: Date.now().toString(),
        user_id: Date.now().toString(),
        company_id: "1",
        employee_id: `EMP${String(employees.length + 1).padStart(3, '0')}`,
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        phone: formData.phone,
        joining_date: formData.joining_date,
        department_id: formData.department_id,
        designation_id: formData.designation_id,
        status: "active",
        avatar: `https://img.heroui.chat/image/avatar?w=150&h=150&u=${Date.now()}`,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      setEmployees(prev => [newEmployee, ...prev]);
      onCreateOpenChange();
      
      addToast({
        title: "Success",
        description: "Employee created successfully",
        color: "success",
      });
      
      // Reset form
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        joining_date: new Date().toISOString().split('T')[0],
        department_id: "",
        designation_id: "",
        basic_salary: 0,
        payment_type: "monthly",
      });
    } catch (error) {
      addToast({
        title: "Error",
        description: "Failed to create employee",
        color: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEditEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    setFormData({
      first_name: employee.first_name,
      last_name: employee.last_name,
      email: employee.email,
      phone: employee.phone || "",
      joining_date: employee.joining_date,
      department_id: employee.department_id || "",
      designation_id: employee.designation_id || "",
      basic_salary: 0,
      payment_type: "monthly",
    });
    onEditOpen();
  };

  const handleUpdateEmployee = async () => {
    if (!selectedEmployee) return;

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEmployees(prev => prev.map(emp => 
        emp.id === selectedEmployee.id 
          ? { ...emp, ...formData, updated_at: new Date().toISOString() }
          : emp
      ));
      
      onEditOpenChange();
      
      addToast({
        title: "Success",
        description: "Employee updated successfully",
        color: "success",
      });
    } catch (error) {
      addToast({
        title: "Error",
        description: "Failed to update employee",
        color: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEmployee = async () => {
    if (!selectedEmployee) return;

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEmployees(prev => prev.filter(emp => emp.id !== selectedEmployee.id));
      onDeleteOpenChange();
      
      addToast({
        title: "Success",
        description: "Employee deleted successfully",
        color: "success",
      });
    } catch (error) {
      addToast({
        title: "Error",
        description: "Failed to delete employee",
        color: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleExportEmployees = () => {
    addToast({
      title: "Export Started",
      description: "Employee data export has been initiated",
      color: "success",
    });
  };

  const handleImportEmployees = () => {
    addToast({
      title: "Import Feature",
      description: "Employee import feature will be available soon",
      color: "info",
    });
  };

  return (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Employees</h1>
          <p className="text-default-500">Manage your team members</p>
        </div>
        <div className="flex gap-2">
          {hasPermission('employees.create') && (
            <Button color="primary" startContent={<Icon icon="lucide:plus" />} onPress={onCreateOpen}>
              Add Employee
            </Button>
          )}
          {hasPermission('employees.import') && (
            <Button variant="flat" startContent={<Icon icon="lucide:upload" />} onPress={handleImportEmployees}>
              Import
            </Button>
          )}
          {hasPermission('employees.export') && (
            <Button variant="flat" startContent={<Icon icon="lucide:download" />} onPress={handleExportEmployees}>
              Export
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.1 }}>
          <Card className="shadow-sm">
            <CardBody className="flex flex-row items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Icon icon="lucide:users" className="text-2xl text-primary" />
              </div>
              <div>
                <p className="text-default-500">Total Employees</p>
                <h3 className="text-2xl font-bold">{employees.length}</h3>
                <p className="text-success text-xs flex items-center">
                  <Icon icon="lucide:trending-up" className="mr-1" />
                  +2 this month
                </p>
              </div>
            </CardBody>
          </Card>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.1 }}>
          <Card className="shadow-sm">
            <CardBody className="flex flex-row items-center gap-4">
              <div className="p-3 rounded-full bg-success/10">
                <Icon icon="lucide:user-check" className="text-2xl text-success" />
              </div>
              <div>
                <p className="text-default-500">Active</p>
                <h3 className="text-2xl font-bold">{employees.filter(e => e.status === 'active').length}</h3>
                <p className="text-success text-xs flex items-center">
                  <Icon icon="lucide:check-circle" className="mr-1" />
                  {Math.round((employees.filter(e => e.status === 'active').length / employees.length) * 100)}% of total
                </p>
              </div>
            </CardBody>
          </Card>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.1 }}>
          <Card className="shadow-sm">
            <CardBody className="flex flex-row items-center gap-4">
              <div className="p-3 rounded-full bg-warning/10">
                <Icon icon="lucide:user-pause" className="text-2xl text-warning" />
              </div>
              <div>
                <p className="text-default-500">On Leave</p>
                <h3 className="text-2xl font-bold">{employees.filter(e => e.status === 'on_leave').length}</h3>
                <p className="text-warning text-xs flex items-center">
                  <Icon icon="lucide:calendar-off" className="mr-1" />
                  Currently away
                </p>
              </div>
            </CardBody>
          </Card>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.1 }}>
          <Card className="shadow-sm">
            <CardBody className="flex flex-row items-center gap-4">
              <div className="p-3 rounded-full bg-danger/10">
                <Icon icon="lucide:user-x" className="text-2xl text-danger" />
              </div>
              <div>
                <p className="text-default-500">Inactive</p>
                <h3 className="text-2xl font-bold">{employees.filter(e => e.status === 'inactive').length}</h3>
                <p className="text-danger text-xs flex items-center">
                  <Icon icon="lucide:minus" className="mr-1" />
                  Not active
                </p>
              </div>
            </CardBody>
          </Card>
        </motion.div>
      </div>

      {/* Employee Table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row gap-4 justify-between">
          <Input
            isClearable
            placeholder="Search by name, email or ID..."
            startContent={<Icon icon="lucide:search" className="text-default-400" />}
            value={searchQuery}
            onValueChange={setSearchQuery}
            className="w-full sm:max-w-[44%]"
          />
          <div className="flex gap-3">
            <Select
              placeholder="Department"
              selectedKeys={selectedDepartment === "all" ? [] : [selectedDepartment]}
              onSelectionChange={(keys) => setSelectedDepartment(Array.from(keys)[0] as string || "all")}
              className="w-40"
            >
              <SelectItem key="all" value="all">All Departments</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept.id} value={dept.id}>
                  {dept.name}
                </SelectItem>
              ))}
            </Select>
            
            <Select
              placeholder="Status"
              selectedKeys={selectedStatus === "all" ? [] : [selectedStatus]}
              onSelectionChange={(keys) => setSelectedStatus(Array.from(keys)[0] as string || "all")}
              className="w-32"
            >
              <SelectItem key="all" value="all">All Status</SelectItem>
              <SelectItem key="active" value="active">Active</SelectItem>
              <SelectItem key="inactive" value="inactive">Inactive</SelectItem>
              <SelectItem key="on_leave" value="on_leave">On Leave</SelectItem>
              <SelectItem key="terminated" value="terminated">Terminated</SelectItem>
            </Select>
          </div>
        </CardHeader>
        <CardBody>
          <Table 
            removeWrapper 
            aria-label="Employees table"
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
              <TableColumn>DEPARTMENT</TableColumn>
              <TableColumn>DESIGNATION</TableColumn>
              <TableColumn>JOIN DATE</TableColumn>
              <TableColumn>STATUS</TableColumn>
              <TableColumn>ACTIONS</TableColumn>
            </TableHeader>
            <TableBody emptyContent="No employees found">
              {items.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar src={employee.avatar} size="sm" />
                      <div>
                        <p className="text-sm font-medium">{employee.first_name} {employee.last_name}</p>
                        <p className="text-xs text-default-500">{employee.email}</p>
                        <p className="text-xs text-default-400">{employee.employee_id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {departments.find(d => d.id === employee.department_id)?.name || 'N/A'}
                  </TableCell>
                  <TableCell>
                    {designations.find(d => d.id === employee.designation_id)?.name || 'N/A'}
                  </TableCell>
                  <TableCell>{new Date(employee.joining_date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Chip 
                      size="sm" 
                      color={statusColorMap[employee.status]}
                      variant="flat"
                    >
                      {employee.status.replace('_', ' ')}
                    </Chip>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {hasPermission('employees.read') && (
                        <Button isIconOnly size="sm" variant="light">
                          <Icon icon="lucide:eye" className="text-default-500" />
                        </Button>
                      )}
                      {hasPermission('employees.update') && (
                        <Button 
                          isIconOnly 
                          size="sm" 
                          variant="light"
                          onPress={() => handleEditEmployee(employee)}
                        >
                          <Icon icon="lucide:edit" className="text-default-500" />
                        </Button>
                      )}
                      {hasPermission('employees.delete') && (
                        <Button 
                          isIconOnly 
                          size="sm" 
                          variant="light"
                          onPress={() => {
                            setSelectedEmployee(employee);
                            onDeleteOpen();
                          }}
                        >
                          <Icon icon="lucide:trash" className="text-danger" />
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

      {/* Create Employee Modal */}
      <Modal isOpen={isCreateOpen} onOpenChange={onCreateOpenChange} size="2xl">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Add New Employee</ModalHeader>
              <ModalBody>
                <Tabs selectedKey={activeTab} onSelectionChange={setActiveTab as any}>
                  <Tab key="personal" title="Personal Info">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="First Name"
                          placeholder="Enter first name"
                          value={formData.first_name}
                          onValueChange={(value) => setFormData(prev => ({ ...prev, first_name: value }))}
                          isRequired
                        />
                        <Input
                          label="Last Name"
                          placeholder="Enter last name"
                          value={formData.last_name}
                          onValueChange={(value) => setFormData(prev => ({ ...prev, last_name: value }))}
                          isRequired
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Email"
                          placeholder="Enter email address"
                          type="email"
                          value={formData.email}
                          onValueChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
                          isRequired
                        />
                        <Input
                          label="Phone"
                          placeholder="Enter phone number"
                          value={formData.phone}
                          onValueChange={(value) => setFormData(prev => ({ ...prev, phone: value }))}
                        />
                      </div>
                    </div>
                  </Tab>
                  <Tab key="employment" title="Employment">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Select
                          label="Department"
                          placeholder="Select department"
                          selectedKeys={formData.department_id ? [formData.department_id] : []}
                          onSelectionChange={(keys) => {
                            const deptId = Array.from(keys)[0] as string;
                            setFormData(prev => ({ 
                              ...prev, 
                              department_id: deptId,
                              designation_id: "" // Reset designation when department changes
                            }));
                          }}
                        >
                          {departments.map((dept) => (
                            <SelectItem key={dept.id} value={dept.id}>
                              {dept.name}
                            </SelectItem>
                          ))}
                        </Select>
                        <Select
                          label="Designation"
                          placeholder="Select designation"
                          selectedKeys={formData.designation_id ? [formData.designation_id] : []}
                          onSelectionChange={(keys) => setFormData(prev => ({ 
                            ...prev, 
                            designation_id: Array.from(keys)[0] as string 
                          }))}
                          isDisabled={!formData.department_id}
                        >
                          {filteredDesignations.map((designation) => (
                            <SelectItem key={designation.id} value={designation.id}>
                              {designation.name}
                            </SelectItem>
                          ))}
                        </Select>
                      </div>
                      <DatePicker
                        label="Joining Date"
                        value={parseDate(formData.joining_date)}
                        onChange={(date) => setFormData(prev => ({ 
                          ...prev, 
                          joining_date: date.toString() 
                        }))}
                      />
                    </div>
                  </Tab>
                  <Tab key="salary" title="Salary">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Basic Salary"
                          placeholder="Enter basic salary"
                          type="number"
                          value={formData.basic_salary?.toString() || ""}
                          onValueChange={(value) => setFormData(prev => ({ 
                            ...prev, 
                            basic_salary: parseFloat(value) || 0 
                          }))}
                        />
                        <Select
                          label="Payment Type"
                          placeholder="Select payment type"
                          selectedKeys={formData.payment_type ? [formData.payment_type] : []}
                          onSelectionChange={(keys) => setFormData(prev => ({ 
                            ...prev, 
                            payment_type: Array.from(keys)[0] as any 
                          }))}
                        >
                          <SelectItem key="monthly" value="monthly">Monthly</SelectItem>
                          <SelectItem key="weekly" value="weekly">Weekly</SelectItem>
                          <SelectItem key="biweekly" value="biweekly">Bi-weekly</SelectItem>
                          <SelectItem key="hourly" value="hourly">Hourly</SelectItem>
                        </Select>
                      </div>
                    </div>
                  </Tab>
                </Tabs>
              </ModalBody>
              <ModalFooter>
                <Button variant="flat" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleCreateEmployee} isLoading={loading}>
                  Create Employee
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Edit Employee Modal */}
      <Modal isOpen={isEditOpen} onOpenChange={onEditOpenChange} size="2xl">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Edit Employee</ModalHeader>
              <ModalBody>
                <Tabs selectedKey={activeTab} onSelectionChange={setActiveTab as any}>
                  <Tab key="personal" title="Personal Info">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="First Name"
                          placeholder="Enter first name"
                          value={formData.first_name}
                          onValueChange={(value) => setFormData(prev => ({ ...prev, first_name: value }))}
                          isRequired
                        />
                        <Input
                          label="Last Name"
                          placeholder="Enter last name"
                          value={formData.last_name}
                          onValueChange={(value) => setFormData(prev => ({ ...prev, last_name: value }))}
                          isRequired
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Email"
                          placeholder="Enter email address"
                          type="email"
                          value={formData.email}
                          onValueChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
                          isRequired
                        />
                        <Input
                          label="Phone"
                          placeholder="Enter phone number"
                          value={formData.phone}
                          onValueChange={(value) => setFormData(prev => ({ ...prev, phone: value }))}
                        />
                      </div>
                    </div>
                  </Tab>
                  <Tab key="employment" title="Employment">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Select
                          label="Department"
                          placeholder="Select department"
                          selectedKeys={formData.department_id ? [formData.department_id] : []}
                          onSelectionChange={(keys) => {
                            const deptId = Array.from(keys)[0] as string;
                            setFormData(prev => ({ 
                              ...prev, 
                              department_id: deptId,
                              designation_id: "" // Reset designation when department changes
                            }));
                          }}
                        >
                          {departments.map((dept) => (
                            <SelectItem key={dept.id} value={dept.id}>
                              {dept.name}
                            </SelectItem>
                          ))}
                        </Select>
                        <Select
                          label="Designation"
                          placeholder="Select designation"
                          selectedKeys={formData.designation_id ? [formData.designation_id] : []}
                          onSelectionChange={(keys) => setFormData(prev => ({ 
                            ...prev, 
                            designation_id: Array.from(keys)[0] as string 
                          }))}
                          isDisabled={!formData.department_id}
                        >
                          {filteredDesignations.map((designation) => (
                            <SelectItem key={designation.id} value={designation.id}>
                              {designation.name}
                            </SelectItem>
                          ))}
                        </Select>
                      </div>
                      <DatePicker
                        label="Joining Date"
                        value={parseDate(formData.joining_date)}
                        onChange={(date) => setFormData(prev => ({ 
                          ...prev, 
                          joining_date: date.toString() 
                        }))}
                      />
                    </div>
                  </Tab>
                </Tabs>
              </ModalBody>
              <ModalFooter>
                <Button variant="flat" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleUpdateEmployee} isLoading={loading}>
                  Update Employee
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteOpen} onOpenChange={onDeleteOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Delete Employee</ModalHeader>
              <ModalBody>
                <p>
                  Are you sure you want to delete <strong>{selectedEmployee?.first_name} {selectedEmployee?.last_name}</strong>? 
                  This action cannot be undone.
                </p>
              </ModalBody>
              <ModalFooter>
                <Button variant="flat" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="danger" onPress={handleDeleteEmployee} isLoading={loading}>
                  Delete
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </motion.div>
  );
}