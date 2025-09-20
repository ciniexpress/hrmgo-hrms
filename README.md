# 🏢 HRMGO - Human Resource Management System

A comprehensive, modern HRMS built with React, TypeScript, Node.js, and MySQL. Features include employee management, attendance tracking, leave management, payroll processing, and advanced reporting with face recognition login.

![HRMGO Dashboard](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)
![Node.js](https://img.shields.io/badge/Node.js-16+-green)
![MySQL](https://img.shields.io/badge/MySQL-8.0+-orange)

## ✨ Features

### 🔐 **Authentication & Security**
- JWT-based authentication
- Face recognition login
- Role-based access control (RBAC)
- Password encryption
- Session management

### 👥 **Employee Management**
- Complete employee profiles
- Department and designation management
- Employee hierarchy
- Bulk operations
- Advanced search and filtering

### ⏰ **Attendance & Time Tracking**
- Check-in/check-out system
- Overtime calculation
- GPS-based attendance
- Timesheet management
- Project time tracking

### 🏖️ **Leave Management**
- Multiple leave types
- Approval workflows
- Leave balance tracking
- Leave calendar integration
- Status tracking

### 💰 **Payroll Management**
- Salary structures
- Automated payroll generation
- Payslip generation
- Tax calculations
- Benefits management

### 📊 **Reports & Analytics**
- Interactive charts and graphs
- Export functionality (PDF, Excel, CSV)
- Real-time data
- Custom date ranges
- Department-wise filtering

### 🎯 **Additional Features**
- Real-time notifications
- File upload and management
- Multi-language support
- Dark/Light theme
- Mobile responsive design
- PWA support

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/hrmgo-hrms.git
   cd hrmgo-hrms
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Configure your database credentials in .env
   npm run migrate
   npm run seed
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   # From project root
   npm install
   # Create .env file with VITE_API_URL=http://localhost:5000/api
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5175
   - Backend API: http://localhost:5000

## 🔑 Default Credentials

- **Super Admin**: admin@hrmgo.com / password123
- **Company Admin**: ceo@hrmgo.com / password123
- **HR Manager**: hr@hrmgo.com / password123
- **Developer**: dev@hrmgo.com / password123
- **Finance Manager**: finance@hrmgo.com / password123

## 🛠️ Tech Stack

### Frontend
- **React 18.3.1** - UI library
- **TypeScript** - Type safety
- **HeroUI 2.8.3** - Component library
- **Tailwind CSS 4.1.11** - Styling
- **Vite 6.0.11** - Build tool
- **React Router DOM 5.3.4** - Routing
- **Recharts 2.12.0** - Charts
- **Framer Motion 11.18.2** - Animations

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads
- **Joi** - Validation

## 📁 Project Structure

```
hrmgo-hrms/
├── backend/                 # Backend API
│   ├── config/             # Database configuration
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── scripts/            # Database migrations & seeds
│   └── utils/              # Helper functions
├── src/                    # Frontend source
│   ├── components/         # Reusable components
│   ├── contexts/           # React contexts
│   ├── layouts/            # Page layouts
│   ├── pages/              # Page components
│   ├── services/           # API services
│   └── styles/             # Global styles
├── public/                 # Static assets
└── docs/                   # Documentation
```

## 🗄️ Database Schema

The system includes 25+ tables covering:
- User management and authentication
- Employee records and hierarchy
- Attendance and time tracking
- Leave management
- Payroll and benefits
- Reports and analytics
- System configuration

## 📱 Screenshots

### Dashboard
![Dashboard](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Dashboard+View)

### Employee Management
![Employees](https://via.placeholder.com/800x400/059669/FFFFFF?text=Employee+Management)

### Attendance Tracking
![Attendance](https://via.placeholder.com/800x400/DC2626/FFFFFF?text=Attendance+Tracking)

### Reports
![Reports](https://via.placeholder.com/800x400/7C3AED/FFFFFF?text=Reports+%26+Analytics)

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hrm_database
JWT_SECRET=your_jwt_secret
PORT=5000
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Backend Deployment
1. Set `NODE_ENV=production`
2. Configure production database
3. Use PM2 for process management
4. Set up reverse proxy (Nginx)

### Frontend Deployment
1. Build: `npm run build`
2. Deploy to static hosting
3. Configure environment variables
4. Set up custom domain

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [HeroUI](https://heroui.com/) for the amazing component library
- [React](https://reactjs.org/) for the frontend framework
- [Node.js](https://nodejs.org/) for the backend runtime
- [MySQL](https://www.mysql.com/) for the database

## 📞 Support

For support and questions:
- Create an issue in this repository
- Contact: your-email@example.com
- Documentation: [Wiki](https://github.com/yourusername/hrmgo-hrms/wiki)

## 🔄 Changelog

### v1.0.0 (2024-01-01)
- Initial release
- Complete HRMS functionality
- Face recognition login
- Advanced reporting
- Mobile responsive design

---

**Made with ❤️ by [Your Name]**