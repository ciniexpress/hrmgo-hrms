# HRMS System Setup Guide

This guide will help you set up the complete HRMS (Human Resource Management System) with both frontend and backend components.

## Prerequisites

- **Node.js** (v16 or higher)
- **MySQL** (v8.0 or higher)
- **XAMPP** (for local development)
- **Git** (for version control)

## Backend Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
```bash
cp .env.example .env
```

Edit the `.env` file with your database credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hrm_database
DB_PORT=3306

JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d

PORT=5000
NODE_ENV=development

CORS_ORIGIN=http://localhost:5175
```

### 4. Database Setup
```bash
# Create database
mysql -u root -p -e "CREATE DATABASE hrm_database;"

# Run migrations
npm run migrate

# Seed database with sample data
npm run seed
```

### 5. Start Backend Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The backend API will be available at `http://localhost:5000`

## Frontend Setup

### 1. Navigate to Project Root
```bash
cd /Applications/XAMPP/xamppfiles/htdocs/HRMS/heroui-project
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the project root:
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start Frontend Development Server
```bash
npm run dev
```

The frontend will be available at `http://localhost:5175`

## Database Schema

The system includes the following main database tables:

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

## Default Login Credentials

After running the seed script, you can use these credentials:

- **Super Admin**: admin@hrmgo.com / password123
- **Company Admin**: ceo@hrmgo.com / password123
- **HR Manager**: hr@hrmgo.com / password123
- **Developer**: dev@hrmgo.com / password123
- **Finance Manager**: finance@hrmgo.com / password123

## Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (RBAC)
- Face recognition login
- Password reset functionality

### 👥 Employee Management
- Complete employee profiles
- Department and designation management
- Employee hierarchy
- Bulk operations

### ⏰ Attendance & Time Tracking
- Check-in/check-out system
- Overtime calculation
- GPS-based attendance
- Timesheet management

### 🏖️ Leave Management
- Multiple leave types
- Approval workflows
- Leave balance tracking
- Leave calendar integration

### 💰 Payroll Management
- Salary structures
- Automated payroll generation
- Payslip generation
- Tax calculations

### 📊 Reports & Analytics
- Income vs Expense reports
- Attendance analytics
- Leave reports
- Payroll reports
- Custom report generation

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/face-login` - Login with face recognition
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout

### Employees
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get single employee
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Attendance
- `POST /api/attendance/check-in` - Check in
- `POST /api/attendance/check-out` - Check out
- `GET /api/attendance` - Get attendance records
- `GET /api/attendance/stats` - Get attendance statistics

### Leave Management
- `GET /api/leave/types` - Get leave types
- `GET /api/leave/applications` - Get leave applications
- `POST /api/leave/apply` - Apply for leave
- `PUT /api/leave/:id/status` - Approve/reject leave
- `GET /api/leave/balance` - Get leave balance

### Reports
- `GET /api/reports/income-expense` - Income vs Expense report
- `GET /api/reports/attendance` - Attendance report
- `GET /api/reports/leave` - Leave report
- `GET /api/reports/payroll` - Payroll report
- `GET /api/reports/timesheet` - Timesheet report

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check MySQL is running
   - Verify database credentials in `.env`
   - Ensure database exists

2. **CORS Error**
   - Check `CORS_ORIGIN` in backend `.env`
   - Ensure frontend URL matches

3. **JWT Token Error**
   - Check `JWT_SECRET` is set in backend `.env`
   - Clear browser localStorage

4. **Face Recognition Not Working**
   - Ensure camera permissions are granted
   - Check browser compatibility
   - Verify HTTPS in production

### Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload
2. **Database Reset**: Run `npm run migrate && npm run seed` to reset database
3. **API Testing**: Use Postman or similar tools to test API endpoints
4. **Logs**: Check console logs for debugging information

## Production Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in `.env`
2. Use PM2 or similar process manager
3. Set up reverse proxy (Nginx)
4. Configure SSL certificates

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy to static hosting (Vercel, Netlify, etc.)
3. Configure environment variables
4. Set up custom domain

## Support

For support and questions:
- Check the documentation
- Review the code comments
- Create an issue in the repository
- Contact the development team

## License

This project is licensed under the MIT License.
