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
  Chip,
  Input,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Textarea,
  Select,
  SelectItem,
  DatePicker,
  Progress,
  Avatar,
  addToast
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useAuth } from "../contexts/AuthContext";
import { parseDate } from "@internationalized/date";

// Sample tasks data
const sampleTasks = [
  {
    id: 1,
    title: "Complete Q1 Performance Reviews",
    description: "Review and approve all employee performance evaluations for Q1",
    assignee: "Sarah Johnson",
    assigneeAvatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=2",
    priority: "high",
    status: "in_progress",
    dueDate: "2024-01-20",
    progress: 75,
    category: "HR",
    tags: ["Performance", "Reviews"]
  },
  {
    id: 2,
    title: "Update Employee Handbook",
    description: "Revise company policies and procedures in the employee handbook",
    assignee: "John Smith",
    assigneeAvatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=1",
    priority: "medium",
    status: "pending",
    dueDate: "2024-01-25",
    progress: 30,
    category: "HR",
    tags: ["Documentation", "Policies"]
  },
  {
    id: 3,
    title: "Conduct Training Session",
    description: "Prepare and deliver training on new software tools",
    assignee: "Mike Wilson",
    assigneeAvatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=3",
    priority: "high",
    status: "completed",
    dueDate: "2024-01-15",
    progress: 100,
    category: "Training",
    tags: ["Software", "Training"]
  },
  {
    id: 4,
    title: "Budget Planning Meeting",
    description: "Prepare budget proposal for next quarter",
    assignee: "Emily Davis",
    assigneeAvatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=4",
    priority: "low",
    status: "pending",
    dueDate: "2024-01-30",
    progress: 0,
    category: "Finance",
    tags: ["Budget", "Planning"]
  }
];

const priorityColors = {
  high: "danger",
  medium: "warning",
  low: "success"
};

const statusColors = {
  pending: "default",
  in_progress: "primary",
  completed: "success",
  cancelled: "danger"
};

export default function TasksPage() {
  const { user } = useAuth();
  const { isOpen: isCreateOpen, onOpen: onCreateOpen, onOpenChange: onCreateOpenChange } = useDisclosure();
  const { isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange } = useDisclosure();
  
  const [tasks, setTasks] = React.useState(sampleTasks);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedPriority, setSelectedPriority] = React.useState("all");
  const [selectedStatus, setSelectedStatus] = React.useState("all");
  const [selectedCategory, setSelectedCategory] = React.useState("all");
  const [selectedTask, setSelectedTask] = React.useState<any>(null);
  
  // Form data for new task
  const [taskForm, setTaskForm] = React.useState({
    title: "",
    description: "",
    assignee: "",
    priority: "medium",
    status: "pending",
    dueDate: "",
    category: "",
    tags: ""
  });

  // Filter tasks based on search and filters
  const filteredTasks = React.useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.assignee.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPriority = 
        selectedPriority === "all" || 
        task.priority === selectedPriority;
      
      const matchesStatus = 
        selectedStatus === "all" || 
        task.status === selectedStatus;
      
      const matchesCategory = 
        selectedCategory === "all" || 
        task.category === selectedCategory;
      
      return matchesSearch && matchesPriority && matchesStatus && matchesCategory;
    });
  }, [tasks, searchQuery, selectedPriority, selectedStatus, selectedCategory]);

  const handleCreateTask = () => {
    if (!taskForm.title || !taskForm.assignee) {
      addToast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        color: "danger",
      });
      return;
    }

    const newTask = {
      id: Date.now(),
      ...taskForm,
      assigneeAvatar: `https://img.heroui.chat/image/avatar?w=150&h=150&u=${Date.now()}`,
      progress: 0,
      tags: taskForm.tags.split(',').map(t => t.trim()).filter(t => t)
    };

    setTasks(prev => [newTask, ...prev]);
    onCreateOpenChange();
    
    addToast({
      title: "Success",
      description: "Task created successfully",
      color: "success",
    });

    // Reset form
    setTaskForm({
      title: "",
      description: "",
      assignee: "",
      priority: "medium",
      status: "pending",
      dueDate: "",
      category: "",
      tags: ""
    });
  };

  const handleEditTask = (task: any) => {
    setSelectedTask(task);
    setTaskForm({
      title: task.title,
      description: task.description,
      assignee: task.assignee,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate,
      category: task.category,
      tags: task.tags.join(', ')
    });
    onEditOpen();
  };

  const handleUpdateTask = () => {
    if (!selectedTask) return;

    setTasks(prev => prev.map(task => 
      task.id === selectedTask.id 
        ? { 
            ...task, 
            ...taskForm, 
            tags: taskForm.tags.split(',').map(t => t.trim()).filter(t => t)
          }
        : task
    ));
    
    onEditOpenChange();
    
    addToast({
      title: "Success",
      description: "Task updated successfully",
      color: "success",
    });
  };

  const handleUpdateTaskStatus = (taskId: number, newStatus: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            status: newStatus,
            progress: newStatus === 'completed' ? 100 : newStatus === 'pending' ? 0 : task.progress
          }
        : task
    ));
    
    addToast({
      title: "Success",
      description: "Task status updated successfully",
      color: "success",
    });
  };

  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const inProgress = tasks.filter(t => t.status === 'in_progress').length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const overdue = tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed').length;

    return { total, completed, inProgress, pending, overdue };
  };

  const stats = getTaskStats();

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tasks</h1>
          <p className="text-default-500 mt-2">Manage your tasks and assignments</p>
        </div>
        <Button color="primary" startContent={<Icon icon="lucide:plus" />} onPress={onCreateOpen}>
          Add Task
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="shadow-sm">
          <CardBody className="flex flex-row items-center gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              <Icon icon="lucide:check-circle" className="text-2xl text-primary" />
            </div>
            <div>
              <p className="text-default-500">Total Tasks</p>
              <h3 className="text-2xl font-bold">{stats.total}</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="shadow-sm">
          <CardBody className="flex flex-row items-center gap-4">
            <div className="p-3 rounded-full bg-success/10">
              <Icon icon="lucide:check" className="text-2xl text-success" />
            </div>
            <div>
              <p className="text-default-500">Completed</p>
              <h3 className="text-2xl font-bold">{stats.completed}</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="shadow-sm">
          <CardBody className="flex flex-row items-center gap-4">
            <div className="p-3 rounded-full bg-warning/10">
              <Icon icon="lucide:clock" className="text-2xl text-warning" />
            </div>
            <div>
              <p className="text-default-500">In Progress</p>
              <h3 className="text-2xl font-bold">{stats.inProgress}</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="shadow-sm">
          <CardBody className="flex flex-row items-center gap-4">
            <div className="p-3 rounded-full bg-default/10">
              <Icon icon="lucide:pause" className="text-2xl text-default" />
            </div>
            <div>
              <p className="text-default-500">Pending</p>
              <h3 className="text-2xl font-bold">{stats.pending}</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="shadow-sm">
          <CardBody className="flex flex-row items-center gap-4">
            <div className="p-3 rounded-full bg-danger/10">
              <Icon icon="lucide:alert-triangle" className="text-2xl text-danger" />
            </div>
            <div>
              <p className="text-default-500">Overdue</p>
              <h3 className="text-2xl font-bold">{stats.overdue}</h3>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Tasks Table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row gap-4 justify-between">
          <Input
            isClearable
            placeholder="Search tasks..."
            startContent={<Icon icon="lucide:search" className="text-default-400" />}
            value={searchQuery}
            onValueChange={setSearchQuery}
            className="w-full sm:max-w-[44%]"
          />
          <div className="flex gap-3">
            <Select
              placeholder="Priority"
              selectedKeys={selectedPriority === "all" ? [] : [selectedPriority]}
              onSelectionChange={(keys) => setSelectedPriority(Array.from(keys)[0] as string || "all")}
              className="w-32"
            >
              <SelectItem key="all" value="all">All Priority</SelectItem>
              <SelectItem key="high" value="high">High</SelectItem>
              <SelectItem key="medium" value="medium">Medium</SelectItem>
              <SelectItem key="low" value="low">Low</SelectItem>
            </Select>
            
            <Select
              placeholder="Status"
              selectedKeys={selectedStatus === "all" ? [] : [selectedStatus]}
              onSelectionChange={(keys) => setSelectedStatus(Array.from(keys)[0] as string || "all")}
              className="w-32"
            >
              <SelectItem key="all" value="all">All Status</SelectItem>
              <SelectItem key="pending" value="pending">Pending</SelectItem>
              <SelectItem key="in_progress" value="in_progress">In Progress</SelectItem>
              <SelectItem key="completed" value="completed">Completed</SelectItem>
              <SelectItem key="cancelled" value="cancelled">Cancelled</SelectItem>
            </Select>

            <Select
              placeholder="Category"
              selectedKeys={selectedCategory === "all" ? [] : [selectedCategory]}
              onSelectionChange={(keys) => setSelectedCategory(Array.from(keys)[0] as string || "all")}
              className="w-32"
            >
              <SelectItem key="all" value="all">All Categories</SelectItem>
              <SelectItem key="HR" value="HR">HR</SelectItem>
              <SelectItem key="Finance" value="Finance">Finance</SelectItem>
              <SelectItem key="Training" value="Training">Training</SelectItem>
              <SelectItem key="IT" value="IT">IT</SelectItem>
            </Select>
          </div>
        </CardHeader>
        <CardBody>
          <Table aria-label="Tasks table">
            <TableHeader>
              <TableColumn>TASK</TableColumn>
              <TableColumn>ASSIGNEE</TableColumn>
              <TableColumn>PRIORITY</TableColumn>
              <TableColumn>STATUS</TableColumn>
              <TableColumn>PROGRESS</TableColumn>
              <TableColumn>DUE DATE</TableColumn>
              <TableColumn>ACTIONS</TableColumn>
            </TableHeader>
            <TableBody emptyContent="No tasks found">
              {filteredTasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium">{task.title}</p>
                      <p className="text-xs text-default-500 truncate max-w-xs">{task.description}</p>
                      <div className="flex gap-1 mt-1">
                        {task.tags.map((tag: string, index: number) => (
                          <Chip key={index} size="sm" variant="flat" color="default">
                            {tag}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar src={task.assigneeAvatar} size="sm" />
                      <span className="text-sm">{task.assignee}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      size="sm" 
                      color={priorityColors[task.priority]}
                      variant="flat"
                    >
                      {task.priority}
                    </Chip>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      size="sm" 
                      color={statusColors[task.status]}
                      variant="flat"
                    >
                      {task.status.replace('_', ' ')}
                    </Chip>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress 
                        value={task.progress} 
                        className="w-16" 
                        size="sm"
                        color={task.progress === 100 ? "success" : "primary"}
                      />
                      <span className="text-xs text-default-500">{task.progress}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{new Date(task.dueDate).toLocaleDateString()}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Dropdown>
                        <DropdownTrigger>
                          <Button isIconOnly size="sm" variant="light">
                            <Icon icon="lucide:more-horizontal" className="text-default-500" />
                          </Button>
                        </DropdownTrigger>
                        <DropdownMenu>
                          <DropdownItem onPress={() => handleEditTask(task)}>
                            <Icon icon="lucide:edit" className="mr-2" />
                            Edit
                          </DropdownItem>
                          <DropdownItem onPress={() => handleUpdateTaskStatus(task.id, 'in_progress')}>
                            <Icon icon="lucide:play" className="mr-2" />
                            Start
                          </DropdownItem>
                          <DropdownItem onPress={() => handleUpdateTaskStatus(task.id, 'completed')}>
                            <Icon icon="lucide:check" className="mr-2" />
                            Complete
                          </DropdownItem>
                          <DropdownItem onPress={() => handleUpdateTaskStatus(task.id, 'cancelled')} color="danger">
                            <Icon icon="lucide:x" className="mr-2" />
                            Cancel
                          </DropdownItem>
                        </DropdownMenu>
                      </Dropdown>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardBody>
      </Card>

      {/* Create Task Modal */}
      <Modal isOpen={isCreateOpen} onOpenChange={onCreateOpenChange} size="lg">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Create New Task</ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Input
                    label="Task Title"
                    placeholder="Enter task title"
                    value={taskForm.title}
                    onValueChange={(value) => setTaskForm(prev => ({ ...prev, title: value }))}
                    isRequired
                  />
                  
                  <Textarea
                    label="Description"
                    placeholder="Enter task description"
                    value={taskForm.description}
                    onValueChange={(value) => setTaskForm(prev => ({ ...prev, description: value }))}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Assignee"
                      placeholder="Enter assignee name"
                      value={taskForm.assignee}
                      onValueChange={(value) => setTaskForm(prev => ({ ...prev, assignee: value }))}
                      isRequired
                    />
                    <Select
                      label="Priority"
                      placeholder="Select priority"
                      selectedKeys={[taskForm.priority]}
                      onSelectionChange={(keys) => setTaskForm(prev => ({ ...prev, priority: Array.from(keys)[0] as string }))}
                    >
                      <SelectItem key="high" value="high">High</SelectItem>
                      <SelectItem key="medium" value="medium">Medium</SelectItem>
                      <SelectItem key="low" value="low">Low</SelectItem>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <DatePicker
                      label="Due Date"
                      value={taskForm.dueDate ? parseDate(taskForm.dueDate) : null}
                      onChange={(date) => setTaskForm(prev => ({ ...prev, dueDate: date?.toString() || "" }))}
                    />
                    <Select
                      label="Category"
                      placeholder="Select category"
                      selectedKeys={taskForm.category ? [taskForm.category] : []}
                      onSelectionChange={(keys) => setTaskForm(prev => ({ ...prev, category: Array.from(keys)[0] as string }))}
                    >
                      <SelectItem key="HR" value="HR">HR</SelectItem>
                      <SelectItem key="Finance" value="Finance">Finance</SelectItem>
                      <SelectItem key="Training" value="Training">Training</SelectItem>
                      <SelectItem key="IT" value="IT">IT</SelectItem>
                    </Select>
                  </div>

                  <Input
                    label="Tags (comma separated)"
                    placeholder="Enter tags"
                    value={taskForm.tags}
                    onValueChange={(value) => setTaskForm(prev => ({ ...prev, tags: value }))}
                  />
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="flat" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleCreateTask}>
                  Create Task
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Edit Task Modal */}
      <Modal isOpen={isEditOpen} onOpenChange={onEditOpenChange} size="lg">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Edit Task</ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Input
                    label="Task Title"
                    placeholder="Enter task title"
                    value={taskForm.title}
                    onValueChange={(value) => setTaskForm(prev => ({ ...prev, title: value }))}
                    isRequired
                  />
                  
                  <Textarea
                    label="Description"
                    placeholder="Enter task description"
                    value={taskForm.description}
                    onValueChange={(value) => setTaskForm(prev => ({ ...prev, description: value }))}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Assignee"
                      placeholder="Enter assignee name"
                      value={taskForm.assignee}
                      onValueChange={(value) => setTaskForm(prev => ({ ...prev, assignee: value }))}
                      isRequired
                    />
                    <Select
                      label="Priority"
                      placeholder="Select priority"
                      selectedKeys={[taskForm.priority]}
                      onSelectionChange={(keys) => setTaskForm(prev => ({ ...prev, priority: Array.from(keys)[0] as string }))}
                    >
                      <SelectItem key="high" value="high">High</SelectItem>
                      <SelectItem key="medium" value="medium">Medium</SelectItem>
                      <SelectItem key="low" value="low">Low</SelectItem>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Status"
                      placeholder="Select status"
                      selectedKeys={[taskForm.status]}
                      onSelectionChange={(keys) => setTaskForm(prev => ({ ...prev, status: Array.from(keys)[0] as string }))}
                    >
                      <SelectItem key="pending" value="pending">Pending</SelectItem>
                      <SelectItem key="in_progress" value="in_progress">In Progress</SelectItem>
                      <SelectItem key="completed" value="completed">Completed</SelectItem>
                      <SelectItem key="cancelled" value="cancelled">Cancelled</SelectItem>
                    </Select>
                    <DatePicker
                      label="Due Date"
                      value={taskForm.dueDate ? parseDate(taskForm.dueDate) : null}
                      onChange={(date) => setTaskForm(prev => ({ ...prev, dueDate: date?.toString() || "" }))}
                    />
                  </div>

                  <Input
                    label="Tags (comma separated)"
                    placeholder="Enter tags"
                    value={taskForm.tags}
                    onValueChange={(value) => setTaskForm(prev => ({ ...prev, tags: value }))}
                  />
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="flat" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleUpdateTask}>
                  Update Task
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
