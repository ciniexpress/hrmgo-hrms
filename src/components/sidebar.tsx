import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
    
    interface SidebarProps {
      isOpen: boolean;
    }
    
    interface NavItem {
      title: string;
      icon: string;
      path: string;
      badge?: number;
    }
    
    interface NavSection {
      title: string;
      items: NavItem[];
    }
    
    export default function Sidebar({ isOpen }: SidebarProps) {
      const location = useLocation();
      
      const navSections: NavSection[] = [
        {
          title: "Main",
          items: [
            { title: "Dashboard", icon: "lucide:layout-dashboard", path: "/dashboard" },
            { title: "Calendar", icon: "lucide:calendar", path: "/dashboard/calendar" },
            { title: "Tasks", icon: "lucide:check-circle", path: "/dashboard/tasks", badge: 3 },
            { title: "Announcements", icon: "lucide:megaphone", path: "/dashboard/announcements" },
            { title: "Profile", icon: "lucide:user", path: "/dashboard/profile" },
          ]
        },
        {
          title: "HR Management",
          items: [
            { title: "Employees", icon: "lucide:users", path: "/dashboard/employees" },
            { title: "Departments", icon: "lucide:building", path: "/dashboard/departments" },
            { title: "Designations", icon: "lucide:award", path: "/dashboard/designations" },
            { title: "Attendance", icon: "lucide:clock", path: "/dashboard/attendance" },
            { title: "Leave Management", icon: "lucide:calendar-off", path: "/dashboard/leave" },
            { title: "Performance", icon: "lucide:trending-up", path: "/dashboard/performance" },
            { title: "Training", icon: "lucide:graduation-cap", path: "/dashboard/training" },
          ]
        },
        {
          title: "Recruitment",
          items: [
            { title: "Job Postings", icon: "lucide:briefcase", path: "/dashboard/recruitment" },
            { title: "Applications", icon: "lucide:file-text", path: "/dashboard/applications" },
            { title: "Interviews", icon: "lucide:video", path: "/dashboard/interviews" },
            { title: "Onboarding", icon: "lucide:user-plus", path: "/dashboard/onboarding" },
          ]
        },
        {
          title: "Finance",
          items: [
            { title: "Payroll", icon: "lucide:credit-card", path: "/dashboard/payroll" },
            { title: "Expenses", icon: "lucide:receipt", path: "/dashboard/expenses" },
            { title: "Assets", icon: "lucide:package", path: "/dashboard/assets" },
          ]
        },
        {
          title: "Reports",
          items: [
            { title: "Income vs Expense", icon: "lucide:trending-up", path: "/dashboard/reports/income-expense" },
            { title: "Monthly Attendance", icon: "lucide:calendar-check", path: "/dashboard/reports/attendance" },
            { title: "Leave Reports", icon: "lucide:calendar-off", path: "/dashboard/reports/leave" },
            { title: "Account Statement", icon: "lucide:file-text", path: "/dashboard/reports/account-statement" },
            { title: "Payroll Reports", icon: "lucide:credit-card", path: "/dashboard/reports/payroll" },
            { title: "Timesheet", icon: "lucide:clock", path: "/dashboard/reports/timesheet" },
          ]
        },
        {
          title: "Communication",
          items: [
            { title: "Chat", icon: "lucide:message-circle", path: "/dashboard/chat" },
            { title: "Notifications", icon: "lucide:bell", path: "/dashboard/notifications" },
            { title: "Documents", icon: "lucide:folder", path: "/dashboard/documents" },
          ]
        },
        {
          title: "Settings",
          items: [
            { title: "Company", icon: "lucide:building-2", path: "/dashboard/company" },
            { title: "System", icon: "lucide:settings", path: "/dashboard/settings" },
            { title: "Users", icon: "lucide:user-cog", path: "/dashboard/users" },
            { title: "Backup", icon: "lucide:database", path: "/dashboard/backup" },
          ]
        }
      ];
      
      return (
        <aside 
          className={`bg-background shadow-2xl border-r border-divider transition-all duration-300 flex flex-col h-full rounded-r-2xl ${
            isOpen ? "w-64" : "w-16"
          }`}
        >
          {/* Logo */}
          <div className="p-4 flex items-center justify-center h-16 border-b border-divider bg-gradient-to-r from-primary/5 to-secondary/5 rounded-t-r-2xl">
            {isOpen ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
                  <Icon icon="lucide:users" className="text-white text-xl" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">HRM<span className="text-primary">GO</span></h1>
                  <p className="text-xs text-default-500">Human Resources</p>
                </div>
              </div>
            ) : (
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
                <Icon icon="lucide:users" className="text-white text-xl" />
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            {isOpen ? (
              <div className="px-3 space-y-1">
                {navSections.map((section, idx) => (
                  <div key={idx} className="mb-6">
                    <div className="flex items-center gap-2 mb-3 px-2">
                      <div className="w-1 h-4 bg-primary rounded-full"></div>
                      <h3 className="text-xs font-semibold text-default-500 uppercase tracking-wider">
                        {section.title}
                      </h3>
                    </div>
                    <div className="space-y-1">
                      {section.items.map((item, itemIdx) => {
                        const isActive = location.pathname === item.path;

                        return (
                          <Link key={itemIdx} to={item.path}>
                            <div
                              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group cursor-pointer ${
                                isActive 
                                  ? "bg-primary text-primary-foreground shadow-md" 
                                  : "hover:bg-default-100 text-default-700 hover:text-foreground"
                              }`}
                            >
                              <div className="relative">
                                <Icon 
                                  icon={item.icon} 
                                  className={`text-lg transition-colors ${
                                    isActive ? "text-primary-foreground" : "text-default-500 group-hover:text-foreground"
                                  }`} 
                                />
                                {item.badge && (
                                  <span className="absolute -top-1 -right-1 bg-danger text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <span className={`text-sm font-medium transition-colors ${
                                isActive ? "text-primary-foreground" : "group-hover:text-foreground"
                              }`}>
                                {item.title}
                              </span>
                              {isActive && (
                                <div className="ml-auto w-1 h-1 bg-primary-foreground rounded-full"></div>
                              )}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-2 space-y-6">
                {navSections.map((section, idx) => (
                  <div key={idx} className="space-y-1">
                    {section.items.slice(0, 3).map((item, itemIdx) => {
                      const isActive = location.pathname === item.path;

                      return (
                        <Link key={itemIdx} to={item.path}>
                          <div
                            className={`flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200 group cursor-pointer ${
                              isActive 
                                ? "bg-primary text-primary-foreground shadow-lg" 
                                : "hover:bg-default-100 text-default-500 hover:text-foreground"
                            }`}
                            title={item.title}
                          >
                            <div className="relative">
                              <Icon 
                                icon={item.icon} 
                                className={`text-lg transition-colors ${
                                  isActive ? "text-primary-foreground" : "group-hover:text-foreground"
                                }`} 
                              />
                              {item.badge && (
                                <span className="absolute -top-1 -right-1 bg-danger text-white text-xs rounded-full w-3 h-3 flex items-center justify-center font-medium">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-divider bg-gradient-to-r from-default-50 to-default-100 rounded-b-r-2xl">
            {isOpen ? (
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-xs text-success font-medium">System Online</span>
                </div>
                <p className="text-xs text-default-500">HRMGO v2.0</p>
                <p className="text-xs text-default-400">© 2024 All rights reserved</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <Icon icon="lucide:copyright" className="text-default-400 text-sm" />
              </div>
            )}
          </div>
        </aside>
      );
    }