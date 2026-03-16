# Project Portfolio Management Platform

A modern web application for managing organizational project portfolios, tracking employees, and analyzing performance metrics.

## Features

✅ **Project Management**
- Create, edit, and delete projects
- Track budget, revenue, and ROI
- Monitor project status and completion
- Risk level assessment
- Team assignment and resource allocation

✅ **Employee Management**
- Manage employee profiles and skills
- Track productivity and availability
- Monitor project assignments
- Experience level tracking
- Department organization

✅ **Dashboard & Analytics**
- Real-time metrics and KPIs
- Project status distribution
- Risk level analysis
- Revenue vs. cost trends
- Department performance comparison
- Interactive data visualizations

✅ **User Authentication**
- Secure login and registration
- Session management
- Protected routes

## Tech Stack

- **React 18.3** with TypeScript
- **React Router 7** for navigation
- **Tailwind CSS 4** for styling
- **Recharts** for data visualization
- **Radix UI** for accessible components
- **Lucide React** for icons

## Quick Start

### Login
1. Navigate to the application
2. Use any email and password (6+ characters minimum)
3. Demo mode will automatically create an account

### Managing Projects
1. Go to **Projects** page
2. Click **+ Create Project** to add a new project
3. Fill in project details (name, department, budget, dates, etc.)
4. Edit or delete projects using the action buttons

### Managing Employees
1. Go to **Employees** page
2. Click **+ Add Employee** to create a new employee profile
3. Fill in employee details (name, department, skills, etc.)
4. Edit or delete employees using the action buttons

### Viewing Analytics
1. Go to **Dashboard** page
2. View key metrics at the top
3. Explore interactive charts and graphs
4. Review department performance table at the bottom

## Demo Data

The application comes pre-loaded with:
- 15 sample projects across 7 departments
- 50 employee profiles with varied skills
- 12 months of historical financial data
- Realistic metrics and distributions

## Project Structure

```
/src/app/
├── App.tsx                 # Main application
├── routes.tsx              # Route configuration
├── pages/
│   ├── Dashboard.tsx       # Main dashboard
│   ├── Projects.tsx        # Project management
│   └── Employees.tsx       # Employee management
├── components/
│   ├── Layout.tsx          # App layout with sidebar
│   ├── AuthForm.tsx        # Login/register form
│   ├── ProjectForm.tsx     # Project create/edit form
│   ├── EmployeeForm.tsx    # Employee create/edit form
│   └── ui/                 # UI components
├── services/
│   └── dataService.ts      # Data operations
├── types/
│   └── index.ts            # TypeScript types
└── utils/
    └── mockData.ts         # Mock data generation
```

## Key Concepts

### Projects
Each project includes:
- Basic info (name, description, department)
- Financial data (budget, actual cost, revenue, ROI)
- Timeline (start date, end date, completion %)
- Status (planning, active, on-hold, completed, cancelled)
- Risk level (low, medium, high, critical)
- Team assignment

### Employees
Each employee includes:
- Personal info (name, email, employee ID)
- Department and role
- Skills and expertise
- Productivity score (0-100)
- Experience level
- Project assignments
- Availability percentage

### Dashboard Metrics
- Total Projects & Active Projects
- Total Revenue & ROI
- Total Employees & Utilization
- Completion Rate
- High Risk Projects

## Production Deployment

For production use, consider:

1. **Backend Integration**
   - Replace localStorage with a real database (MongoDB/PostgreSQL)
   - Implement RESTful API with Node.js/Express
   - Add JWT authentication
   - Implement role-based access control

2. **Security**
   - Encrypt sensitive data
   - Secure API endpoints
   - Add input validation
   - Implement CSRF protection

3. **Features**
   - Real-time collaboration
   - Email notifications
   - Advanced reporting
   - Data export (PDF/Excel)
   - Mobile optimization

## Support

For questions or issues, please refer to the PROJECT_OVERVIEW.md file for detailed documentation.

---

Built with React, TypeScript, and Tailwind CSS
