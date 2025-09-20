import React from "react";
import { BrowserRouter as Router, Switch, Route, Redirect } from "react-router-dom";
import { Spinner, ToastProvider } from "@heroui/react";
import { motion } from "framer-motion";

// Styles
import "./styles/global.css";

// Contexts
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { EventsProvider } from "./contexts/EventsContext";

// Layouts
import DashboardLayout from "./layouts/dashboard-layout";

// Components
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Dashboard from "./pages/dashboard";
import Employees from "./pages/employees";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Profile from "./pages/profile";
import Attendance from "./pages/attendance";
import LeaveManagement from "./pages/leave-management";
import Payroll from "./pages/payroll";
import Recruitment from "./pages/recruitment";
import Calendar from "./pages/calendar";
import Tasks from "./pages/tasks";
import Announcements from "./pages/announcements";

// Report Pages
import IncomeExpenseReport from "./pages/reports/income-expense";
import AttendanceReport from "./pages/reports/attendance";
import LeaveReport from "./pages/reports/leave";
import AccountStatementReport from "./pages/reports/account-statement";
import PayrollReport from "./pages/reports/payroll";
import TimesheetReport from "./pages/reports/timesheet";

function AppContent() {
  const [loading, setLoading] = React.useState(true);
  const { user } = useAuth();
  
  React.useEffect(() => {
    // Reduce loading time for better performance
    const timer = setTimeout(() => {
      setLoading(false);
    }, 200);
    
    return () => clearTimeout(timer);
  }, []);
  
  if (loading) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex min-h-screen flex-col items-center justify-center p-8 gap-4"
      >
        <Spinner size="lg" color="primary" />
        <p className="text-default-600 text-lg">Loading HRM System...</p>
      </motion.div>
    );
  }
  
  return (
    <Router>
      <Switch>
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/dashboard">
          <ProtectedRoute>
            <DashboardLayout>
              <Switch>
                <Route exact path="/dashboard" component={Dashboard} />
                <Route path="/dashboard/calendar">
                  <ProtectedRoute>
                    <Calendar />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/tasks">
                  <ProtectedRoute>
                    <Tasks />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/announcements">
                  <ProtectedRoute>
                    <Announcements />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/profile">
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/employees">
                  <ProtectedRoute requiredPermission="employees.read">
                    <Employees />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/attendance">
                  <ProtectedRoute requiredPermission="attendance.read">
                    <Attendance />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/leave">
                  <ProtectedRoute requiredPermission="leave.read">
                    <LeaveManagement />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/payroll">
                  <ProtectedRoute requiredPermission="payroll.read">
                    <Payroll />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/recruitment">
                  <ProtectedRoute requiredPermission="recruitment.read">
                    <Recruitment />
                  </ProtectedRoute>
                </Route>
                {/* Report Routes */}
                <Route path="/dashboard/reports/income-expense">
                  <ProtectedRoute requiredPermission="reports.read">
                    <IncomeExpenseReport />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/reports/attendance">
                  <ProtectedRoute requiredPermission="reports.read">
                    <AttendanceReport />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/reports/leave">
                  <ProtectedRoute requiredPermission="reports.read">
                    <LeaveReport />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/reports/account-statement">
                  <ProtectedRoute requiredPermission="reports.read">
                    <AccountStatementReport />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/reports/payroll">
                  <ProtectedRoute requiredPermission="reports.read">
                    <PayrollReport />
                  </ProtectedRoute>
                </Route>
                <Route path="/dashboard/reports/timesheet">
                  <ProtectedRoute requiredPermission="reports.read">
                    <TimesheetReport />
                  </ProtectedRoute>
                </Route>
                {/* Add more routes here as needed */}
              </Switch>
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Redirect from="/" to={user ? "/dashboard" : "/login"} />
      </Switch>
    </Router>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <EventsProvider>
        <ToastProvider />
        <AppContent />
      </EventsProvider>
    </AuthProvider>
  );
}
