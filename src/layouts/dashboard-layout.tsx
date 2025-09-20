import React from "react";
import { Link, useLocation, useHistory } from "react-router-dom";
import { 
  Navbar, 
  NavbarBrand, 
  NavbarContent, 
  NavbarItem, 
  Button, 
  Dropdown, 
  DropdownTrigger, 
  DropdownMenu, 
  DropdownItem,
  Avatar,
  Badge,
  Chip
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useTheme } from "@heroui/use-theme";
import Sidebar from "../components/sidebar";
import { useAuth } from "../contexts/AuthContext";
    
    interface DashboardLayoutProps {
      children: React.ReactNode;
    }
    
export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const location = useLocation();
  const history = useHistory();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
      
      // Fix the sidebar toggle functionality
      const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
      };
      
      const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
      };
      
      return (
        <div className="flex h-screen bg-background">
          {/* Sidebar */}
          <div className="flex-shrink-0">
            <Sidebar isOpen={isSidebarOpen} />
          </div>
          
          {/* Main Content */}
          <div className="flex flex-col flex-1 overflow-hidden">
            {/* Top Navbar */}
            <Navbar maxWidth="full" className="shadow-lg rounded-b-2xl bg-background/80 backdrop-blur-md border-b border-divider">
              <NavbarContent className="sm:flex gap-4" justify="start">
                <Button 
                  isIconOnly 
                  variant="light" 
                  onPress={toggleSidebar}
                  aria-label="Toggle sidebar"
                  className="rounded-lg"
                >
                  <Icon icon="lucide:menu" className="text-xl" />
                </Button>
                <NavbarBrand>
                  <p className="font-bold text-inherit">HRM System</p>
                </NavbarBrand>
              </NavbarContent>
              
              <NavbarContent justify="end">
                <NavbarItem>
                  <Button 
                    isIconOnly 
                    variant="light" 
                    onPress={toggleTheme}
                    aria-label="Toggle theme"
                    className="rounded-lg"
                  >
                    <Icon 
                      icon={theme === "light" ? "lucide:moon" : "lucide:sun"} 
                      className="text-xl" 
                    />
                  </Button>
                </NavbarItem>
                
                <NavbarItem>
                  <Badge content="5" color="danger">
                    <Button isIconOnly variant="light" aria-label="Notifications" className="rounded-lg">
                      <Icon icon="lucide:bell" className="text-xl" />
                    </Button>
                  </Badge>
                </NavbarItem>
                
                <Dropdown placement="bottom-end">
                  <DropdownTrigger>
                    <div className="flex items-center gap-2">
                      <Avatar
                        isBordered
                        as="button"
                        className="transition-transform"
                        color="primary"
                        name={user?.name || "User"}
                        size="sm"
                        src={user?.avatar}
                      />
                      <div className="hidden sm:block text-left">
                        <p className="text-sm font-medium">{user?.name}</p>
                        <Chip size="sm" color="primary" variant="flat">
                          {user?.role?.replace('_', ' ')}
                        </Chip>
                      </div>
                    </div>
                  </DropdownTrigger>
                  <DropdownMenu aria-label="Profile Actions" variant="flat">
                    <DropdownItem key="profile" className="h-14 gap-2">
                      <p className="font-semibold">Signed in as</p>
                      <p className="font-semibold">{user?.email}</p>
                    </DropdownItem>
                    <DropdownItem key="profile" startContent={<Icon icon="lucide:user" />}>
                      My Profile
                    </DropdownItem>
                    <DropdownItem key="settings" startContent={<Icon icon="lucide:settings" />}>
                      Settings
                    </DropdownItem>
                    <DropdownItem key="help_and_feedback" startContent={<Icon icon="lucide:help-circle" />}>
                      Help & Feedback
                    </DropdownItem>
                    <DropdownItem 
                      key="logout" 
                      color="danger" 
                      startContent={<Icon icon="lucide:log-out" />}
                      onPress={() => {
                        logout();
                        history.push('/login');
                      }}
                    >
                      Log Out
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </NavbarContent>
            </Navbar>
            
            {/* Page Content */}
            <main className="flex-1 overflow-y-auto bg-content1">
              {children}
            </main>
          </div>
        </div>
      );
    }