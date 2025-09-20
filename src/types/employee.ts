// Employee related types and interfaces

export interface Employee {
  id: string;
  user_id: string;
  company_id: string;
  branch_id?: string;
  department_id?: string;
  designation_id?: string;
  employee_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  date_of_birth?: string;
  gender?: 'male' | 'female' | 'other';
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zip_code?: string;
  joining_date: string;
  exit_date?: string;
  status: 'active' | 'inactive' | 'on_leave' | 'terminated';
  avatar?: string;
  created_at: string;
  updated_at: string;
  
  // Related data
  user?: User;
  company?: Company;
  branch?: Branch;
  department?: Department;
  designation?: Designation;
  salary?: EmployeeSalary;
  documents?: EmployeeDocument[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'company_admin' | 'employee';
  status: 'active' | 'inactive';
  profile_photo?: string;
  email_verified_at?: string;
  created_at: string;
  updated_at: string;
}

export interface Company {
  id: string;
  name: string;
  legal_name?: string;
  tax_id?: string;
  registration_number?: string;
  logo?: string;
  email?: string;
  phone?: string;
  website?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zip_code?: string;
  created_at: string;
  updated_at: string;
}

export interface Branch {
  id: string;
  company_id: string;
  name: string;
  location?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zip_code?: string;
  created_at: string;
  updated_at: string;
}

export interface Department {
  id: string;
  company_id: string;
  branch_id?: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Designation {
  id: string;
  company_id: string;
  department_id?: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface EmployeeSalary {
  id: string;
  employee_id: string;
  basic_salary: number;
  effective_date: string;
  end_date?: string;
  payment_type: 'monthly' | 'weekly' | 'biweekly' | 'hourly';
  bank_name?: string;
  account_number?: string;
  account_name?: string;
  created_at: string;
  updated_at: string;
  
  // Related data
  components?: EmployeeSalaryComponent[];
}

export interface EmployeeSalaryComponent {
  id: string;
  employee_salary_id: string;
  salary_component_id: string;
  amount: number;
  percentage?: number;
  created_at: string;
  updated_at: string;
  
  // Related data
  component?: SalaryComponent;
}

export interface SalaryComponent {
  id: string;
  company_id: string;
  name: string;
  type: 'earning' | 'deduction';
  is_taxable: boolean;
  is_fixed: boolean;
  created_at: string;
  updated_at: string;
}

export interface EmployeeDocument {
  id: string;
  employee_id: string;
  document_type: string;
  document_name: string;
  file_path: string;
  expiry_date?: string;
  created_at: string;
  updated_at: string;
}

// Form data interfaces
export interface CreateEmployeeData {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  date_of_birth?: string;
  gender?: 'male' | 'female' | 'other';
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zip_code?: string;
  joining_date: string;
  branch_id?: string;
  department_id?: string;
  designation_id?: string;
  basic_salary?: number;
  payment_type?: 'monthly' | 'weekly' | 'biweekly' | 'hourly';
  bank_name?: string;
  account_number?: string;
  account_name?: string;
}

export interface UpdateEmployeeData extends Partial<CreateEmployeeData> {
  status?: 'active' | 'inactive' | 'on_leave' | 'terminated';
  exit_date?: string;
}

// Filter and search interfaces
export interface EmployeeFilters {
  status?: string;
  department_id?: string;
  branch_id?: string;
  designation_id?: string;
  search?: string;
  page?: number;
  per_page?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

// API response interfaces
export interface EmployeeListResponse {
  data: Employee[];
  meta: {
    total: number;
    page: number;
    per_page: number;
    last_page: number;
  };
}

export interface EmployeeStats {
  total: number;
  active: number;
  inactive: number;
  on_leave: number;
  terminated: number;
  by_department: Record<string, number>;
  by_designation: Record<string, number>;
}
