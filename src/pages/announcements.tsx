import React from "react";
import { 
  Card, 
  CardBody, 
  CardHeader,
  CardFooter,
  Button,
  Input,
  Textarea,
  Select,
  SelectItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Chip,
  Badge,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Divider,
  Avatar,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Switch,
  Tabs,
  Tab
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useAuth } from "../contexts/AuthContext";
import moment from 'moment';

// Announcement categories and their configurations
const announcementCategories = [
  { key: 'general', label: 'General', color: '#0070F3', icon: 'lucide:megaphone' },
  { key: 'hr', label: 'HR Updates', color: '#00C49F', icon: 'lucide:users' },
  { key: 'policy', label: 'Policy Changes', color: '#F5A524', icon: 'lucide:file-text' },
  { key: 'benefits', label: 'Benefits', color: '#F31260', icon: 'lucide:heart' },
  { key: 'training', label: 'Training', color: '#8884D8', icon: 'lucide:graduation-cap' },
  { key: 'safety', label: 'Safety', color: '#FF6B6B', icon: 'lucide:shield' },
  { key: 'maintenance', label: 'Maintenance', color: '#10B981', icon: 'lucide:wrench' },
  { key: 'holiday', label: 'Holiday', color: '#8B5CF6', icon: 'lucide:calendar-off' },
];

// Priority levels
const priorityLevels = [
  { key: 'low', label: 'Low', color: 'default' },
  { key: 'medium', label: 'Medium', color: 'warning' },
  { key: 'high', label: 'High', color: 'danger' },
  { key: 'urgent', label: 'Urgent', color: 'danger' },
];

// Sample announcements data
const initialAnnouncements = [
  {
    id: 1,
    title: "Company Holiday Notice",
    content: "Office will be closed on July 4th for Independence Day. All employees are encouraged to enjoy the holiday with their families. Emergency contact information will be available on the company website.",
    category: "holiday",
    priority: "high",
    author: "HR Department",
    authorAvatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=hr1",
    publishDate: "2024-07-01",
    expiryDate: "2024-07-05",
    read: false,
    status: "published",
    tags: ["holiday", "office closure"],
    attachments: [],
    readCount: 45,
    totalRecipients: 150
  },
  {
    id: 2,
    title: "New Health Benefits Package",
    content: "We're excited to announce enhanced health insurance coverage starting August 1st. The new package includes dental, vision, and mental health benefits. Please review the attached documents for detailed information.",
    category: "benefits",
    priority: "medium",
    author: "Benefits Team",
    authorAvatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=benefits1",
    publishDate: "2024-06-28",
    expiryDate: "2024-08-01",
    read: true,
    status: "published",
    tags: ["health", "insurance", "benefits"],
    attachments: ["health-benefits-guide.pdf"],
    readCount: 120,
    totalRecipients: 150
  },
  {
    id: 3,
    title: "Remote Work Policy Update",
    content: "Updated guidelines for remote work arrangements have been published. Key changes include flexible working hours and improved communication protocols. All managers should review and implement these changes by next week.",
    category: "policy",
    priority: "medium",
    author: "Policy Team",
    authorAvatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=policy1",
    publishDate: "2024-06-25",
    expiryDate: "2024-07-25",
    read: false,
    status: "published",
    tags: ["remote work", "policy", "guidelines"],
    attachments: ["remote-work-policy.pdf"],
    readCount: 89,
    totalRecipients: 150
  },
  {
    id: 4,
    title: "Q2 Performance Review Schedule",
    content: "Q2 performance reviews are scheduled for next week. Please ensure all self-assessments are completed by Friday. Managers will conduct one-on-one meetings with their team members.",
    category: "hr",
    priority: "low",
    author: "HR Manager",
    authorAvatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=hr2",
    publishDate: "2024-06-20",
    expiryDate: "2024-07-20",
    read: true,
    status: "published",
    tags: ["performance", "review", "Q2"],
    attachments: ["performance-review-form.pdf"],
    readCount: 134,
    totalRecipients: 150
  },
  {
    id: 5,
    title: "Office Maintenance - Elevator Service",
    content: "The main elevator will be under maintenance this Saturday from 8 AM to 2 PM. Please use the stairs or the service elevator during this time. We apologize for any inconvenience.",
    category: "maintenance",
    priority: "medium",
    author: "Facilities Team",
    authorAvatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=facilities1",
    publishDate: "2024-07-10",
    expiryDate: "2024-07-13",
    read: false,
    status: "published",
    tags: ["maintenance", "elevator", "facilities"],
    attachments: [],
    readCount: 23,
    totalRecipients: 150
  },
  {
    id: 6,
    title: "Safety Training Session",
    content: "Mandatory safety training session will be conducted next Tuesday at 2 PM in the main conference room. All employees must attend. Please confirm your attendance by Monday.",
    category: "safety",
    priority: "high",
    author: "Safety Officer",
    authorAvatar: "https://img.heroui.chat/image/avatar?w=150&h=150&u=safety1",
    publishDate: "2024-07-08",
    expiryDate: "2024-07-15",
    read: false,
    status: "published",
    tags: ["safety", "training", "mandatory"],
    attachments: ["safety-training-agenda.pdf"],
    readCount: 67,
    totalRecipients: 150
  }
];

export default function AnnouncementsPage() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = React.useState(initialAnnouncements);
  const [selectedAnnouncement, setSelectedAnnouncement] = React.useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = React.useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);
  const [selectedTab, setSelectedTab] = React.useState("all");
  const [filterCategory, setFilterCategory] = React.useState("all");
  const [filterPriority, setFilterPriority] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  
  // Form state for new/edit announcement
  const [announcementForm, setAnnouncementForm] = React.useState({
    title: "",
    content: "",
    category: "general",
    priority: "medium",
    publishDate: new Date(),
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    status: "draft",
    tags: "",
    attachments: []
  });

  // Filter announcements based on search, category, priority, and tab
  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         announcement.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         announcement.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || announcement.category === filterCategory;
    const matchesPriority = filterPriority === "all" || announcement.priority === filterPriority;
    
    let matchesTab = true;
    if (selectedTab === "unread") {
      matchesTab = !announcement.read;
    } else if (selectedTab === "published") {
      matchesTab = announcement.status === "published";
    } else if (selectedTab === "draft") {
      matchesTab = announcement.status === "draft";
    } else if (selectedTab === "expired") {
      matchesTab = new Date(announcement.expiryDate) < new Date();
    }
    
    return matchesSearch && matchesCategory && matchesPriority && matchesTab;
  });

  // Handle viewing announcement
  const handleViewAnnouncement = (announcement) => {
    setSelectedAnnouncement(announcement);
    setIsViewModalOpen(true);
    
    // Mark as read
    if (!announcement.read) {
      const updatedAnnouncements = announcements.map(a => 
        a.id === announcement.id ? { ...a, read: true, readCount: a.readCount + 1 } : a
      );
      setAnnouncements(updatedAnnouncements);
    }
  };

  // Handle adding new announcement
  const handleAddAnnouncement = () => {
    const newAnnouncement = {
      id: Date.now(),
      ...announcementForm,
      author: user?.name || "Current User",
      authorAvatar: user?.avatar || "https://img.heroui.chat/image/avatar?w=150&h=150&u=user",
      publishDate: announcementForm.publishDate.toISOString().split('T')[0],
      expiryDate: announcementForm.expiryDate.toISOString().split('T')[0],
      read: false,
      tags: announcementForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      readCount: 0,
      totalRecipients: 150
    };
    setAnnouncements([newAnnouncement, ...announcements]);
    setIsAddModalOpen(false);
    resetForm();
  };

  // Handle editing announcement
  const handleEditAnnouncement = () => {
    const updatedAnnouncements = announcements.map(announcement => 
      announcement.id === selectedAnnouncement.id 
        ? { 
            ...announcement, 
            ...announcementForm,
            publishDate: announcementForm.publishDate.toISOString().split('T')[0],
            expiryDate: announcementForm.expiryDate.toISOString().split('T')[0],
            tags: announcementForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
          }
        : announcement
    );
    setAnnouncements(updatedAnnouncements);
    setIsEditModalOpen(false);
    setIsViewModalOpen(false);
    resetForm();
  };

  // Handle deleting announcement
  const handleDeleteAnnouncement = () => {
    const updatedAnnouncements = announcements.filter(a => a.id !== selectedAnnouncement.id);
    setAnnouncements(updatedAnnouncements);
    setIsViewModalOpen(false);
    setSelectedAnnouncement(null);
  };

  // Handle export announcements
  const handleExportAnnouncements = () => {
    const csvContent = [
      ['Title', 'Category', 'Priority', 'Status', 'Created Date', 'Author', 'Description'],
      ...filteredAnnouncements.map(announcement => [
        announcement.title,
        announcement.category,
        announcement.priority,
        announcement.status,
        moment(announcement.publishDate).format('YYYY-MM-DD'),
        announcement.author,
        announcement.content.replace(/\n/g, ' ').substring(0, 100) + '...'
      ])
    ].map(row => row.map(field => `"${field}"`).join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `announcements_${moment().format('YYYY-MM-DD')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle publishing announcement
  const handlePublishAnnouncement = () => {
    const updatedAnnouncements = announcements.map(announcement => 
      announcement.id === selectedAnnouncement.id 
        ? { ...announcement, status: "published" }
        : announcement
    );
    setAnnouncements(updatedAnnouncements);
    setIsViewModalOpen(false);
    setSelectedAnnouncement(null);
  };

  // Reset form
  const resetForm = () => {
    setAnnouncementForm({
      title: "",
      content: "",
      category: "general",
      priority: "medium",
      publishDate: new Date(),
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      status: "draft",
      tags: "",
      attachments: []
    });
  };

  // Open edit modal
  const openEditModal = () => {
    setAnnouncementForm({
      title: selectedAnnouncement.title,
      content: selectedAnnouncement.content,
      category: selectedAnnouncement.category,
      priority: selectedAnnouncement.priority,
      publishDate: new Date(selectedAnnouncement.publishDate),
      expiryDate: new Date(selectedAnnouncement.expiryDate),
      status: selectedAnnouncement.status,
      tags: selectedAnnouncement.tags.join(', '),
      attachments: selectedAnnouncement.attachments
    });
    setIsEditModalOpen(true);
  };

  // Get category configuration
  const getCategoryConfig = (category) => {
    return announcementCategories.find(cat => cat.key === category) || announcementCategories[0];
  };

  // Get priority configuration
  const getPriorityConfig = (priority) => {
    return priorityLevels.find(pri => pri.key === priority) || priorityLevels[1];
  };

  // Statistics
  const stats = {
    total: announcements.length,
    unread: announcements.filter(a => !a.read).length,
    published: announcements.filter(a => a.status === "published").length,
    draft: announcements.filter(a => a.status === "draft").length,
    expired: announcements.filter(a => new Date(a.expiryDate) < new Date()).length,
    highPriority: announcements.filter(a => a.priority === "high" || a.priority === "urgent").length
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Announcements</h1>
          <p className="text-default-500 mt-2">Manage company announcements and communications</p>
        </div>
        <div className="flex gap-2">
          <Button 
            color="primary" 
            startContent={<Icon icon="lucide:plus" />}
            onPress={() => setIsAddModalOpen(true)}
          >
            New Announcement
          </Button>
          <Button 
            variant="flat" 
            startContent={<Icon icon="lucide:download" />}
            onPress={handleExportAnnouncements}
          >
            Export
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardBody className="flex flex-row items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Icon icon="lucide:megaphone" className="text-lg text-primary" />
            </div>
            <div>
              <p className="text-xs text-default-500 font-medium">Total</p>
              <p className="text-lg font-bold text-foreground mt-1">{stats.total}</p>
            </div>
          </CardBody>
        </Card>
        
        <Card className="border-l-4 border-l-warning">
          <CardBody className="flex flex-row items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-warning/10">
              <Icon icon="lucide:mail" className="text-lg text-warning" />
            </div>
            <div>
              <p className="text-xs text-default-500 font-medium">Unread</p>
              <p className="text-lg font-bold text-foreground mt-1">{stats.unread}</p>
            </div>
          </CardBody>
        </Card>
        
        <Card className="border-l-4 border-l-success">
          <CardBody className="flex flex-row items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-success/10">
              <Icon icon="lucide:check-circle" className="text-lg text-success" />
            </div>
            <div>
              <p className="text-xs text-default-500 font-medium">Published</p>
              <p className="text-lg font-bold text-foreground mt-1">{stats.published}</p>
            </div>
          </CardBody>
        </Card>
        
        <Card className="border-l-4 border-l-default">
          <CardBody className="flex flex-row items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-default-100">
              <Icon icon="lucide:edit" className="text-lg text-default-600" />
            </div>
            <div>
              <p className="text-xs text-default-500 font-medium">Drafts</p>
              <p className="text-lg font-bold text-foreground mt-1">{stats.draft}</p>
            </div>
          </CardBody>
        </Card>
        
        <Card className="border-l-4 border-l-danger">
          <CardBody className="flex flex-row items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-danger/10">
              <Icon icon="lucide:alert-triangle" className="text-lg text-danger" />
            </div>
            <div>
              <p className="text-xs text-default-500 font-medium">High Priority</p>
              <p className="text-lg font-bold text-foreground mt-1">{stats.highPriority}</p>
            </div>
          </CardBody>
        </Card>
        
        <Card className="border-l-4 border-l-secondary">
          <CardBody className="flex flex-row items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-secondary/10">
              <Icon icon="lucide:clock" className="text-lg text-secondary" />
            </div>
            <div>
              <p className="text-xs text-default-500 font-medium">Expired</p>
              <p className="text-lg font-bold text-foreground mt-1">{stats.expired}</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardBody>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search announcements..."
                value={searchQuery}
                onValueChange={setSearchQuery}
                startContent={<Icon icon="lucide:search" />}
                variant="bordered"
              />
            </div>
            <Button 
              variant="bordered" 
              className="w-40 justify-start"
              onPress={() => {
                const newCategory = filterCategory === "all" ? "general" : 
                  filterCategory === "general" ? "hr" :
                  filterCategory === "hr" ? "policy" :
                  filterCategory === "policy" ? "benefits" :
                  filterCategory === "benefits" ? "training" :
                  filterCategory === "training" ? "safety" :
                  filterCategory === "safety" ? "maintenance" :
                  filterCategory === "maintenance" ? "holiday" : "all";
                setFilterCategory(newCategory);
              }}
            >
              {filterCategory === "all" ? "All Categories" : announcementCategories.find(c => c.key === filterCategory)?.label}
              <Icon icon="lucide:chevron-down" />
            </Button>
            <Button 
              variant="bordered" 
              className="w-32 justify-start"
              onPress={() => {
                const newPriority = filterPriority === "all" ? "low" : 
                  filterPriority === "low" ? "medium" :
                  filterPriority === "medium" ? "high" :
                  filterPriority === "high" ? "urgent" : "all";
                setFilterPriority(newPriority);
              }}
            >
              {filterPriority === "all" ? "All Priorities" : priorityLevels.find(p => p.key === filterPriority)?.label}
              <Icon icon="lucide:chevron-down" />
            </Button>
          </div>
        </CardBody>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Announcements List */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <Tabs 
                selectedKey={selectedTab} 
                onSelectionChange={(key) => setSelectedTab(key as string)}
                variant="underlined"
              >
                <Tab key="all" title="All">
                  <Badge color="primary" variant="flat" size="sm">{filteredAnnouncements.length}</Badge>
                </Tab>
                <Tab key="unread" title="Unread">
                  <Badge color="warning" variant="flat" size="sm">{stats.unread}</Badge>
                </Tab>
                <Tab key="published" title="Published">
                  <Badge color="success" variant="flat" size="sm">{stats.published}</Badge>
                </Tab>
                <Tab key="draft" title="Drafts">
                  <Badge color="default" variant="flat" size="sm">{stats.draft}</Badge>
                </Tab>
                <Tab key="expired" title="Expired">
                  <Badge color="secondary" variant="flat" size="sm">{stats.expired}</Badge>
                </Tab>
              </Tabs>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {filteredAnnouncements.length === 0 ? (
                  <div className="text-center py-12">
                    <Icon icon="lucide:megaphone" className="text-4xl text-default-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-default-500 mb-2">No announcements found</h3>
                    <p className="text-sm text-default-400">Try adjusting your filters or create a new announcement.</p>
                  </div>
                ) : (
                  filteredAnnouncements.map((announcement) => {
                    const categoryConfig = getCategoryConfig(announcement.category);
                    const priorityConfig = getPriorityConfig(announcement.priority);
                    const isExpired = new Date(announcement.expiryDate) < new Date();
                    
                    return (
                      <div 
                        key={announcement.id} 
                        className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-md cursor-pointer ${
                          announcement.read 
                            ? "bg-default-50 border-divider" 
                            : "bg-primary/5 border-primary/20"
                        } ${isExpired ? "opacity-60" : ""}`}
                        onClick={() => handleViewAnnouncement(announcement)}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Avatar 
                              src={announcement.authorAvatar} 
                              size="sm" 
                              name={announcement.author}
                            />
                            <div>
                              <h5 className="font-semibold text-sm">{announcement.title}</h5>
                              <p className="text-xs text-default-500">by {announcement.author}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Chip 
                              size="sm" 
                              color={priorityConfig.color as any}
                              variant="flat"
                            >
                              {priorityConfig.label}
                            </Chip>
                            <Chip 
                              size="sm" 
                              color={announcement.status === "published" ? "success" : "default"}
                              variant="flat"
                            >
                              {announcement.status}
                            </Chip>
                            {!announcement.read && (
                              <div className="w-2 h-2 bg-primary rounded-full"></div>
                            )}
                          </div>
                        </div>
                        
                        <p className="text-sm text-default-600 mb-3 line-clamp-2">
                          {announcement.content}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <div 
                                className="w-3 h-3 rounded-full" 
                                style={{ backgroundColor: categoryConfig.color }}
                              />
                              <span className="text-xs text-default-500">{categoryConfig.label}</span>
                            </div>
                            <span className="text-xs text-default-400">
                              {moment(announcement.publishDate).format('MMM DD, YYYY')}
                            </span>
                            <span className="text-xs text-default-400">
                              {announcement.readCount}/{announcement.totalRecipients} read
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {announcement.attachments.length > 0 && (
                              <Icon icon="lucide:paperclip" className="text-xs text-default-400" />
                            )}
                            {announcement.tags.length > 0 && (
                              <Icon icon="lucide:tag" className="text-xs text-default-400" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Categories */}
          <Card>
            <CardHeader>
              <h4 className="font-bold text-large">Categories</h4>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                {announcementCategories.map((category) => (
                  <div key={category.key} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded" 
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="text-sm text-default-600">{category.label}</span>
                    </div>
                    <Badge 
                      color="default" 
                      variant="flat" 
                      size="sm"
                    >
                      {announcements.filter(a => a.category === category.key).length}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Recent Announcements */}
          <Card>
            <CardHeader>
              <h4 className="font-bold text-large">Recent</h4>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                {announcements
                  .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
                  .slice(0, 5)
                  .map((announcement) => {
                    const categoryConfig = getCategoryConfig(announcement.category);
                    return (
                      <div 
                        key={announcement.id} 
                        className="flex items-start gap-3 p-2 rounded-lg hover:bg-default-50 transition-colors cursor-pointer"
                        onClick={() => handleViewAnnouncement(announcement)}
                      >
                        <div 
                          className="p-1.5 rounded-full"
                          style={{ backgroundColor: `${categoryConfig.color}20`, color: categoryConfig.color }}
                        >
                          <Icon icon={categoryConfig.icon} className="text-xs" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-xs">{announcement.title}</p>
                          <p className="text-xs text-default-500">
                            {moment(announcement.publishDate).format('MMM DD')}
                          </p>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </CardBody>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <h4 className="font-bold text-large">Quick Actions</h4>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                <Button 
                  size="sm" 
                  color="primary" 
                  variant="flat" 
                  className="w-full justify-start"
                  startContent={<Icon icon="lucide:plus" />}
                  onPress={() => setIsAddModalOpen(true)}
                >
                  New Announcement
                </Button>
                <Button 
                  size="sm" 
                  color="default" 
                  variant="flat" 
                  className="w-full justify-start"
                  startContent={<Icon icon="lucide:download" />}
                >
                  Export All
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* View Announcement Modal */}
      <Modal 
        isOpen={isViewModalOpen} 
        onOpenChange={setIsViewModalOpen}
        placement="center"
        size="2xl"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                {selectedAnnouncement && (
                  <div className="flex items-start justify-between w-full">
                    <div className="flex items-center gap-3">
                      <Avatar 
                        src={selectedAnnouncement.authorAvatar} 
                        size="md" 
                        name={selectedAnnouncement.author}
                      />
                      <div>
                        <h3 className="text-xl font-semibold">{selectedAnnouncement.title}</h3>
                        <p className="text-sm text-default-500">by {selectedAnnouncement.author}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Chip 
                        size="sm" 
                        color={getPriorityConfig(selectedAnnouncement.priority).color as any}
                        variant="flat"
                      >
                        {getPriorityConfig(selectedAnnouncement.priority).label}
                      </Chip>
                      <Chip 
                        size="sm" 
                        color={selectedAnnouncement.status === "published" ? "success" : "default"}
                        variant="flat"
                      >
                        {selectedAnnouncement.status}
                      </Chip>
                    </div>
                  </div>
                )}
              </ModalHeader>
              <ModalBody>
                {selectedAnnouncement && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Icon icon="lucide:calendar" className="text-default-400" />
                        <div>
                          <p className="text-sm font-medium">Published</p>
                          <p className="text-sm text-default-500">
                            {moment(selectedAnnouncement.publishDate).format('MMMM DD, YYYY')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Icon icon="lucide:clock" className="text-default-400" />
                        <div>
                          <p className="text-sm font-medium">Expires</p>
                          <p className="text-sm text-default-500">
                            {moment(selectedAnnouncement.expiryDate).format('MMMM DD, YYYY')}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded" 
                        style={{ backgroundColor: getCategoryConfig(selectedAnnouncement.category).color }}
                      />
                      <span className="text-sm font-medium">
                        {getCategoryConfig(selectedAnnouncement.category).label}
                      </span>
                    </div>

                    <Divider />

                    <div>
                      <p className="text-sm font-medium mb-2">Content</p>
                      <p className="text-sm text-default-600 whitespace-pre-wrap">
                        {selectedAnnouncement.content}
                      </p>
                    </div>

                    {selectedAnnouncement.tags.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-2">Tags</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedAnnouncement.tags.map((tag, index) => (
                            <Chip key={index} size="sm" variant="flat" color="default">
                              {tag}
                            </Chip>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedAnnouncement.attachments.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-2">Attachments</p>
                        <div className="space-y-2">
                          {selectedAnnouncement.attachments.map((attachment, index) => (
                            <div key={index} className="flex items-center gap-2 p-2 bg-default-50 rounded-lg">
                              <Icon icon="lucide:file" className="text-default-400" />
                              <span className="text-sm">{attachment}</span>
                              <Button size="sm" variant="light" isIconOnly>
                                <Icon icon="lucide:download" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between p-3 bg-default-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-default-500">
                          {selectedAnnouncement.readCount} of {selectedAnnouncement.totalRecipients} read
                        </span>
                        <span className="text-sm text-default-500">
                          {Math.round((selectedAnnouncement.readCount / selectedAnnouncement.totalRecipients) * 100)}% read rate
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Close
                </Button>
                {selectedAnnouncement?.status === "draft" && (
                  <Button 
                    color="success" 
                    variant="flat"
                    onPress={handlePublishAnnouncement}
                  >
                    Publish
                  </Button>
                )}
                <Button 
                  color="primary" 
                  variant="flat"
                  onPress={openEditModal}
                >
                  Edit
                </Button>
                <Button 
                  color="danger" 
                  variant="flat"
                  onPress={handleDeleteAnnouncement}
                >
                  Delete
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Add Announcement Modal */}
      <Modal 
        isOpen={isAddModalOpen} 
        onOpenChange={setIsAddModalOpen}
        placement="center"
        size="2xl"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <h3 className="text-xl font-semibold">Create New Announcement</h3>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Input
                    label="Title"
                    placeholder="Enter announcement title"
                    value={announcementForm.title}
                    onValueChange={(value) => setAnnouncementForm({...announcementForm, title: value})}
                    variant="bordered"
                    isRequired
                  />
                  
                  <Select
                    label="Category"
                    placeholder="Select category"
                    selectedKeys={[announcementForm.category]}
                    onSelectionChange={(keys) => setAnnouncementForm({...announcementForm, category: Array.from(keys)[0] as string})}
                    variant="bordered"
                  >
                    {announcementCategories.map((category) => (
                      <SelectItem key={category.key}>
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: category.color }}
                          />
                          {category.label}
                        </div>
                      </SelectItem>
                    ))}
                  </Select>

                  <Select
                    label="Priority"
                    placeholder="Select priority"
                    selectedKeys={[announcementForm.priority]}
                    onSelectionChange={(keys) => setAnnouncementForm({...announcementForm, priority: Array.from(keys)[0] as string})}
                    variant="bordered"
                  >
                    {priorityLevels.map((priority) => (
                      <SelectItem key={priority.key}>
                        <Chip size="sm" color={priority.color as any} variant="flat">
                          {priority.label}
                        </Chip>
                      </SelectItem>
                    ))}
                  </Select>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Publish Date"
                      type="date"
                      value={announcementForm.publishDate.toISOString().split('T')[0]}
                      onValueChange={(value) => setAnnouncementForm({...announcementForm, publishDate: new Date(value)})}
                      variant="bordered"
                    />
                    <Input
                      label="Expiry Date"
                      type="date"
                      value={announcementForm.expiryDate.toISOString().split('T')[0]}
                      onValueChange={(value) => setAnnouncementForm({...announcementForm, expiryDate: new Date(value)})}
                      variant="bordered"
                    />
                  </div>

                  <Input
                    label="Tags (comma separated)"
                    placeholder="e.g., urgent, policy, benefits"
                    value={announcementForm.tags}
                    onValueChange={(value) => setAnnouncementForm({...announcementForm, tags: value})}
                    variant="bordered"
                  />

                  <Textarea
                    label="Content"
                    placeholder="Enter announcement content"
                    value={announcementForm.content}
                    onValueChange={(value) => setAnnouncementForm({...announcementForm, content: value})}
                    variant="bordered"
                    minRows={6}
                    isRequired
                  />

                  <Select
                    label="Status"
                    placeholder="Select status"
                    selectedKeys={[announcementForm.status]}
                    onSelectionChange={(keys) => setAnnouncementForm({...announcementForm, status: Array.from(keys)[0] as string})}
                    variant="bordered"
                  >
                    <SelectItem key="draft">Draft</SelectItem>
                    <SelectItem key="published">Published</SelectItem>
                  </Select>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleAddAnnouncement}>
                  Create Announcement
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Edit Announcement Modal */}
      <Modal 
        isOpen={isEditModalOpen} 
        onOpenChange={setIsEditModalOpen}
        placement="center"
        size="2xl"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <h3 className="text-xl font-semibold">Edit Announcement</h3>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Input
                    label="Title"
                    placeholder="Enter announcement title"
                    value={announcementForm.title}
                    onValueChange={(value) => setAnnouncementForm({...announcementForm, title: value})}
                    variant="bordered"
                    isRequired
                  />
                  
                  <Select
                    label="Category"
                    placeholder="Select category"
                    selectedKeys={[announcementForm.category]}
                    onSelectionChange={(keys) => setAnnouncementForm({...announcementForm, category: Array.from(keys)[0] as string})}
                    variant="bordered"
                  >
                    {announcementCategories.map((category) => (
                      <SelectItem key={category.key}>
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: category.color }}
                          />
                          {category.label}
                        </div>
                      </SelectItem>
                    ))}
                  </Select>

                  <Select
                    label="Priority"
                    placeholder="Select priority"
                    selectedKeys={[announcementForm.priority]}
                    onSelectionChange={(keys) => setAnnouncementForm({...announcementForm, priority: Array.from(keys)[0] as string})}
                    variant="bordered"
                  >
                    {priorityLevels.map((priority) => (
                      <SelectItem key={priority.key}>
                        <Chip size="sm" color={priority.color as any} variant="flat">
                          {priority.label}
                        </Chip>
                      </SelectItem>
                    ))}
                  </Select>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Publish Date"
                      type="date"
                      value={announcementForm.publishDate.toISOString().split('T')[0]}
                      onValueChange={(value) => setAnnouncementForm({...announcementForm, publishDate: new Date(value)})}
                      variant="bordered"
                    />
                    <Input
                      label="Expiry Date"
                      type="date"
                      value={announcementForm.expiryDate.toISOString().split('T')[0]}
                      onValueChange={(value) => setAnnouncementForm({...announcementForm, expiryDate: new Date(value)})}
                      variant="bordered"
                    />
                  </div>

                  <Input
                    label="Tags (comma separated)"
                    placeholder="e.g., urgent, policy, benefits"
                    value={announcementForm.tags}
                    onValueChange={(value) => setAnnouncementForm({...announcementForm, tags: value})}
                    variant="bordered"
                  />

                  <Textarea
                    label="Content"
                    placeholder="Enter announcement content"
                    value={announcementForm.content}
                    onValueChange={(value) => setAnnouncementForm({...announcementForm, content: value})}
                    variant="bordered"
                    minRows={6}
                    isRequired
                  />

                  <Select
                    label="Status"
                    placeholder="Select status"
                    selectedKeys={[announcementForm.status]}
                    onSelectionChange={(keys) => setAnnouncementForm({...announcementForm, status: Array.from(keys)[0] as string})}
                    variant="bordered"
                  >
                    <SelectItem key="draft">Draft</SelectItem>
                    <SelectItem key="published">Published</SelectItem>
                  </Select>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleEditAnnouncement}>
                  Update Announcement
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}