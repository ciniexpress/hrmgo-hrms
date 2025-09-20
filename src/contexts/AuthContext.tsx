import React, { createContext, useContext, useState, useEffect } from 'react';
import { addToast } from '@heroui/react';
import apiService from '../services/api';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'company_admin' | 'employee';
  company_id?: string;
  avatar?: string;
  permissions: string[];
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: RegisterData) => Promise<boolean>;
  isLoading: boolean;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  company_name?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to get permissions by role
const getPermissionsByRole = (role: string): string[] => {
  switch (role) {
    case 'super_admin':
      return ['*']; // All permissions
    case 'company_admin':
      return [
        'employees.read', 'employees.create', 'employees.update', 'employees.delete',
        'attendance.read', 'attendance.create', 'attendance.update',
        'leave.read', 'leave.create', 'leave.update', 'leave.approve',
        'payroll.read', 'payroll.create', 'payroll.update',
        'recruitment.read', 'recruitment.create', 'recruitment.update',
        'reports.read'
      ];
    case 'employee':
      return [
        'profile.read', 'profile.update',
        'attendance.read', 'attendance.create',
        'leave.read', 'leave.create',
        'payslip.read'
      ];
    default:
      return [];
  }
};

// Mock user data for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Super Admin',
    email: 'admin@hrmgo.com',
    role: 'super_admin',
    permissions: ['*'], // All permissions
    avatar: 'https://img.heroui.chat/image/avatar?w=150&h=150&u=1'
  },
  {
    id: '2',
    name: 'Company Admin',
    email: 'company@hrmgo.com',
    role: 'company_admin',
    company_id: 'company_1',
    permissions: [
      'employees.read', 'employees.create', 'employees.update', 'employees.delete',
      'attendance.read', 'attendance.create', 'attendance.update',
      'leave.read', 'leave.create', 'leave.update', 'leave.approve',
      'payroll.read', 'payroll.create', 'payroll.update',
      'recruitment.read', 'recruitment.create', 'recruitment.update',
      'reports.read'
    ],
    avatar: 'https://img.heroui.chat/image/avatar?w=150&h=150&u=2'
  },
  {
    id: '3',
    name: 'John Doe',
    email: 'employee@hrmgo.com',
    role: 'employee',
    company_id: 'company_1',
    permissions: [
      'profile.read', 'profile.update',
      'attendance.read', 'attendance.create',
      'leave.read', 'leave.create',
      'payslip.read'
    ],
    avatar: 'https://img.heroui.chat/image/avatar?w=150&h=150&u=3'
  }
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('hrm_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem('hrm_user');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      const response = await apiService.login({ email, password });
      
      if (response.success && response.data) {
        const userData: User = {
          id: response.data.user.id.toString(),
          name: `${response.data.user.firstName} ${response.data.user.lastName}`,
          email: response.data.user.email,
          role: response.data.user.role,
          company_id: response.data.user.companyId?.toString(),
          avatar: response.data.user.profilePicture,
          permissions: getPermissionsByRole(response.data.user.role)
        };
        
        setUser(userData);
        localStorage.setItem('hrm_user', JSON.stringify(userData));
        
        addToast({
          title: 'Login Successful',
          description: `Welcome back, ${userData.name}!`,
          color: 'success',
        });
        return true;
      } else {
        addToast({
          title: 'Login Failed',
          description: response.message || 'Invalid email or password',
          color: 'danger',
        });
        return false;
      }
    } catch (error: any) {
      addToast({
        title: 'Login Error',
        description: error.message || 'An error occurred during login',
        color: 'danger',
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      const response = await apiService.register({
        email: userData.email,
        password: userData.password,
        firstName: userData.name.split(' ')[0],
        lastName: userData.name.split(' ').slice(1).join(' '),
        companyName: userData.company_name || 'New Company'
      });
      
      if (response.success && response.data) {
        const newUser: User = {
          id: response.data.user.id.toString(),
          name: `${response.data.user.firstName} ${response.data.user.lastName}`,
          email: response.data.user.email,
          role: response.data.user.role,
          company_id: response.data.user.companyId?.toString(),
          avatar: response.data.user.profilePicture,
          permissions: getPermissionsByRole(response.data.user.role)
        };
        
        setUser(newUser);
        localStorage.setItem('hrm_user', JSON.stringify(newUser));
        
        addToast({
          title: 'Registration Successful',
          description: 'Your account has been created successfully',
          color: 'success',
        });
        
        return true;
      } else {
        addToast({
          title: 'Registration Failed',
          description: response.message || 'Registration failed',
          color: 'danger',
        });
        return false;
      }
    } catch (error: any) {
      addToast({
        title: 'Registration Error',
        description: error.message || 'An error occurred during registration',
        color: 'danger',
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await apiService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      localStorage.removeItem('hrm_user');
      addToast({
        title: 'Logged Out',
        description: 'You have been logged out successfully',
        color: 'default',
      });
    }
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    if (user.permissions.includes('*')) return true; // Super admin
    return user.permissions.includes(permission);
  };

  const hasRole = (role: string): boolean => {
    if (!user) return false;
    return user.role === role;
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    register,
    isLoading,
    hasPermission,
    hasRole,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
