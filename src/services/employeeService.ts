import { apiService } from './api';
import { 
  Employee, 
  CreateEmployeeData, 
  UpdateEmployeeData, 
  EmployeeFilters, 
  EmployeeListResponse,
  EmployeeStats,
  EmployeeDocument,
  EmployeeSalary
} from '../types/employee';

class EmployeeService {
  // Get list of employees with filters
  async getEmployees(filters: EmployeeFilters = {}): Promise<EmployeeListResponse> {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await apiService.get(`/employees?${params.toString()}`);
    return response.data;
  }

  // Get single employee by ID
  async getEmployee(id: string): Promise<Employee> {
    const response = await apiService.get(`/employees/${id}`);
    return response.data;
  }

  // Create new employee
  async createEmployee(employeeData: CreateEmployeeData): Promise<Employee> {
    const response = await apiService.post('/employees', employeeData);
    return response.data;
  }

  // Update employee
  async updateEmployee(id: string, employeeData: UpdateEmployeeData): Promise<Employee> {
    const response = await apiService.put(`/employees/${id}`, employeeData);
    return response.data;
  }

  // Delete employee
  async deleteEmployee(id: string): Promise<void> {
    await apiService.delete(`/employees/${id}`);
  }

  // Bulk delete employees
  async bulkDeleteEmployees(ids: string[]): Promise<void> {
    await apiService.post('/employees/bulk-delete', { ids });
  }

  // Import employees from CSV/Excel
  async importEmployees(file: File): Promise<{ success: number; errors: any[] }> {
    const response = await apiService.uploadFile('/employees/import', file);
    return response.data;
  }

  // Export employees to CSV/Excel
  async exportEmployees(filters: EmployeeFilters = {}, format: 'csv' | 'excel' = 'excel'): Promise<void> {
    const params = new URLSearchParams();
    params.append('format', format);
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    await apiService.downloadFile(`/employees/export?${params.toString()}`, `employees.${format}`);
  }

  // Get employee statistics
  async getEmployeeStats(): Promise<EmployeeStats> {
    const response = await apiService.get('/employees/stats');
    return response.data;
  }

  // Get employee documents
  async getEmployeeDocuments(employeeId: string): Promise<EmployeeDocument[]> {
    const response = await apiService.get(`/employees/${employeeId}/documents`);
    return response.data;
  }

  // Upload employee document
  async uploadEmployeeDocument(
    employeeId: string, 
    file: File, 
    documentType: string,
    documentName: string,
    expiryDate?: string
  ): Promise<EmployeeDocument> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('document_type', documentType);
    formData.append('document_name', documentName);
    if (expiryDate) {
      formData.append('expiry_date', expiryDate);
    }

    const response = await apiService.uploadFile(`/employees/${employeeId}/documents`, file, {
      document_type: documentType,
      document_name: documentName,
      expiry_date: expiryDate
    });
    return response.data;
  }

  // Delete employee document
  async deleteEmployeeDocument(employeeId: string, documentId: string): Promise<void> {
    await apiService.delete(`/employees/${employeeId}/documents/${documentId}`);
  }

  // Get employee salary information
  async getEmployeeSalary(employeeId: string): Promise<EmployeeSalary> {
    const response = await apiService.get(`/employees/${employeeId}/salary`);
    return response.data;
  }

  // Update employee salary
  async updateEmployeeSalary(employeeId: string, salaryData: Partial<EmployeeSalary>): Promise<EmployeeSalary> {
    const response = await apiService.put(`/employees/${employeeId}/salary`, salaryData);
    return response.data;
  }

  // Generate employee ID
  async generateEmployeeId(): Promise<string> {
    const response = await apiService.get('/employees/generate-id');
    return response.data.employee_id;
  }

  // Check email availability
  async checkEmailAvailability(email: string): Promise<boolean> {
    const response = await apiService.get(`/employees/check-email?email=${encodeURIComponent(email)}`);
    return response.data.available;
  }

  // Get employee by employee ID
  async getEmployeeByEmployeeId(employeeId: string): Promise<Employee> {
    const response = await apiService.get(`/employees/by-employee-id/${employeeId}`);
    return response.data;
  }

  // Update employee status
  async updateEmployeeStatus(id: string, status: 'active' | 'inactive' | 'on_leave' | 'terminated'): Promise<Employee> {
    const response = await apiService.patch(`/employees/${id}/status`, { status });
    return response.data;
  }

  // Get employees by department
  async getEmployeesByDepartment(departmentId: string): Promise<Employee[]> {
    const response = await apiService.get(`/employees/by-department/${departmentId}`);
    return response.data;
  }

  // Get employees by designation
  async getEmployeesByDesignation(designationId: string): Promise<Employee[]> {
    const response = await apiService.get(`/employees/by-designation/${designationId}`);
    return response.data;
  }

  // Search employees
  async searchEmployees(query: string, filters: EmployeeFilters = {}): Promise<Employee[]> {
    const params = new URLSearchParams();
    params.append('q', query);
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await apiService.get(`/employees/search?${params.toString()}`);
    return response.data;
  }

  // Get employee hierarchy (for org chart)
  async getEmployeeHierarchy(): Promise<any> {
    const response = await apiService.get('/employees/hierarchy');
    return response.data;
  }

  // Get employee performance summary
  async getEmployeePerformanceSummary(employeeId: string): Promise<any> {
    const response = await apiService.get(`/employees/${employeeId}/performance`);
    return response.data;
  }

  // Get employee attendance summary
  async getEmployeeAttendanceSummary(employeeId: string, month?: string, year?: string): Promise<any> {
    const params = new URLSearchParams();
    if (month) params.append('month', month);
    if (year) params.append('year', year);

    const response = await apiService.get(`/employees/${employeeId}/attendance-summary?${params.toString()}`);
    return response.data;
  }

  // Get employee leave summary
  async getEmployeeLeaveSummary(employeeId: string): Promise<any> {
    const response = await apiService.get(`/employees/${employeeId}/leave-summary`);
    return response.data;
  }

  // Send welcome email to new employee
  async sendWelcomeEmail(employeeId: string): Promise<void> {
    await apiService.post(`/employees/${employeeId}/send-welcome-email`);
  }

  // Reset employee password
  async resetEmployeePassword(employeeId: string): Promise<void> {
    await apiService.post(`/employees/${employeeId}/reset-password`);
  }

  // Get employee onboarding checklist
  async getEmployeeOnboardingChecklist(employeeId: string): Promise<any> {
    const response = await apiService.get(`/employees/${employeeId}/onboarding-checklist`);
    return response.data;
  }

  // Update onboarding checklist item
  async updateOnboardingChecklistItem(employeeId: string, itemId: string, completed: boolean): Promise<void> {
    await apiService.patch(`/employees/${employeeId}/onboarding-checklist/${itemId}`, { completed });
  }
}

// Create singleton instance
export const employeeService = new EmployeeService();

export default employeeService;
