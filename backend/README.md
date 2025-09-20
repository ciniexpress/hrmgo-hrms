# HRMS Backend API

A comprehensive Human Resource Management System backend built with Node.js, Express, and MySQL.

## Features

- 🔐 **Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (RBAC)
  - Face recognition login
  - Password reset functionality

- 👥 **Employee Management**
  - Complete employee profiles
  - Department and designation management
  - Employee hierarchy
  - Bulk operations

- ⏰ **Attendance & Time Tracking**
  - Check-in/check-out system
  - Overtime calculation
  - GPS-based attendance
  - Timesheet management

- 🏖️ **Leave Management**
  - Multiple leave types
  - Approval workflows
  - Leave balance tracking
  - Leave calendar integration

- 💰 **Payroll Management**
  - Salary structures
  - Automated payroll generation
  - Payslip generation
  - Tax calculations

- 📊 **Reports & Analytics**
  - Income vs Expense reports
  - Attendance analytics
  - Leave reports
  - Payroll reports
  - Custom report generation

## Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hrm-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your database credentials and other configurations.

4. **Database Setup**
   ```bash
   # Create database
   mysql -u root -p -e "CREATE DATABASE hrm_database;"
   
   # Run migrations
   npm run migrate
   
   # Seed database
   npm run seed
   ```

5. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/face-login` - Login with face recognition
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout

### Face Recognition
- `POST /api/face-recognition/register-face` - Register face for user
- `POST /api/face-recognition/verify-face` - Verify face for login
- `GET /api/face-recognition/status` - Get face registration status
- `DELETE /api/face-recognition/delete-face` - Delete face registration

### Employees
- `GET /api/employees` - Get all employees (with pagination)
- `GET /api/employees/:id` - Get single employee
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee
- `GET /api/employees/stats/overview` - Get employee statistics

### Attendance
- `POST /api/attendance/check-in` - Check in
- `POST /api/attendance/check-out` - Check out
- `GET /api/attendance` - Get attendance records
- `GET /api/attendance/stats` - Get attendance statistics
- `PUT /api/attendance/:id` - Update attendance record

### Leave Management
- `GET /api/leave/types` - Get leave types
- `GET /api/leave/applications` - Get leave applications
- `POST /api/leave/apply` - Apply for leave
- `PUT /api/leave/:id/status` - Approve/reject leave
- `GET /api/leave/balance` - Get leave balance
- `PUT /api/leave/:id/cancel` - Cancel leave application
- `GET /api/leave/stats` - Get leave statistics

### Payroll
- `GET /api/payroll/periods` - Get payroll periods
- `POST /api/payroll/periods` - Create payroll period
- `GET /api/payroll/periods/:id/records` - Get payroll records
- `POST /api/payroll/periods/:id/generate` - Generate payroll
- `PUT /api/payroll/periods/:id/approve` - Approve payroll
- `GET /api/payroll/payslips` - Get employee payslips
- `GET /api/payroll/payslips/:id` - Get payslip details
- `GET /api/payroll/stats` - Get payroll statistics

### Reports
- `GET /api/reports/income-expense` - Income vs Expense report
- `GET /api/reports/attendance` - Attendance report
- `GET /api/reports/leave` - Leave report
- `GET /api/reports/payroll` - Payroll report
- `GET /api/reports/timesheet` - Timesheet report
- `GET /api/reports/account-statement` - Account statement report

## Database Schema

The database includes the following main tables:

### Core Tables
- `users` - User accounts and authentication
- `companies` - Company information
- `branches` - Company branches
- `departments` - Organizational departments
- `designations` - Job designations
- `employees` - Employee records
- `permissions` - System permissions
- `role_permissions` - Role-based permissions

### HR Tables
- `attendance` - Attendance records
- `leave_types` - Types of leave
- `leave_applications` - Leave applications
- `leave_balances` - Employee leave balances
- `timesheets` - Time tracking records
- `projects` - Project management
- `tasks` - Task management

### Payroll Tables
- `salary_structures` - Salary structure templates
- `salary_components` - Salary components
- `employee_salaries` - Employee salary records
- `payroll_periods` - Payroll periods
- `payroll_records` - Individual payroll records
- `payslips` - Generated payslips

## Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt for password security
- **Rate Limiting** - API rate limiting to prevent abuse
- **CORS Protection** - Cross-origin resource sharing protection
- **Input Validation** - Request validation using Joi
- **SQL Injection Prevention** - Parameterized queries
- **Helmet Security** - Security headers

## Error Handling

The API includes comprehensive error handling:

- **Validation Errors** - 400 Bad Request
- **Authentication Errors** - 401 Unauthorized
- **Authorization Errors** - 403 Forbidden
- **Not Found Errors** - 404 Not Found
- **Server Errors** - 500 Internal Server Error

## Testing

```bash
# Run tests (when implemented)
npm test

# Run tests with coverage
npm run test:coverage
```

## Deployment

1. **Production Environment Setup**
   ```bash
   NODE_ENV=production npm start
   ```

2. **Docker Deployment** (optional)
   ```bash
   docker build -t hrm-backend .
   docker run -p 5000:5000 hrm-backend
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.
