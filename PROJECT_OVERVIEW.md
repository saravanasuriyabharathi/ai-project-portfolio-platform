# Project Portfolio Management Platform

## Overview

A comprehensive web application for managing organizational project portfolios with data-driven analytics and resource optimization. This platform helps organizations track projects, manage employees, analyze performance, and optimize resource allocation.

## System Architecture

```
Frontend (React.js + TypeScript)
    ↓
React Router (Multi-page Navigation)
    ↓
Data Service Layer (LocalStorage - simulating Node.js/Express API)
    ↓
Visualization Layer (Recharts)
```

## Technology Stack

### Frontend
- **React 18.3** with TypeScript
- **React Router 7** for navigation
- **Tailwind CSS 4** for styling
- **Recharts** for data visualization
- **Radix UI** components for accessible UI
- **Lucide React** for icons
- **Sonner** for notifications

### Simulated Backend (localStorage)
In production, this would be:
- **Node.js** with Express.js
- **MongoDB** or **PostgreSQL** for database

## Key Features

### 1. Project Portfolio Management
- Create, read, update, delete (CRUD) operations for projects
- Track project status, budget, timeline, and completion
- Monitor risk levels and team assignments
- Filter and search capabilities
- Visual project cards with key metrics

**Project Fields:**
- Project name, department, description
- Budget, actual cost, expected revenue
- Start date, end date, completion percentage
- Status: Planning, Active, On-Hold, Completed, Cancelled
- Risk level: Low, Medium, High, Critical
- Team size and complexity (1-10)
- Assigned employees

### 2. Employee & Resource Management
- Manage employee profiles and skills
- Track productivity scores and availability
- Monitor project assignments
- Experience levels: Junior, Mid-Level, Senior, Lead, Principal
- Department-based organization
- Skills tracking and matching

**Employee Fields:**
- Employee ID, name, email
- Department and experience level
- Skills array (technology/expertise)
- Productivity score (0-100)
- Years of experience
- Salary and availability percentage
- Assigned projects

### 3. Interactive Dashboard

**Key Metrics:**
- Total projects (active, completed, cancelled)
- Total budget and revenue
- Average ROI across portfolio
- Resource utilization percentage
- Project completion rate
- High-risk project count

**Visualizations:**
- Project status distribution (pie chart)
- Risk level distribution (bar chart)
- Revenue vs. Cost trends (line chart)
- Department performance (horizontal bar chart)
- Department performance summary table

### 4. User Authentication
- Login/Register functionality
- Session management with localStorage
- Protected routes
- User profile display
- Role-based access (Admin, Manager, User)

## Folder Structure

```
/src/app/
├── App.tsx                    # Main application component
├── routes.tsx                 # React Router configuration
├── types/
│   └── index.ts              # TypeScript interfaces
├── services/
│   └── dataService.ts        # Data operations & CRUD
├── utils/
│   └── mockData.ts           # Mock data generators
├── components/
│   ├── Layout.tsx            # Main layout with sidebar
│   ├── AuthForm.tsx          # Login/Register form
│   ├── MetricCard.tsx        # Dashboard metric cards
│   ├── ProjectForm.tsx       # Project create/edit form
│   ├── EmployeeForm.tsx      # Employee create/edit form
│   └── ui/                   # Reusable UI components
└── pages/
    ├── Dashboard.tsx         # Main dashboard
    ├── Projects.tsx          # Project management
    └── Employees.tsx         # Employee management
```

## Data Models

### Project
```typescript
{
  id: string
  name: string
  department: string
  budget: number
  actualCost: number
  revenue: number
  startDate: string
  endDate: string
  status: 'planning' | 'active' | 'on-hold' | 'completed' | 'cancelled'
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  completionPercentage: number
  teamSize: number
  complexity: number (1-10)
  description: string
  assignedEmployees: string[]
}
```

### Employee
```typescript
{
  id: string
  employeeId: string
  name: string
  email: string
  department: string
  skills: string[]
  productivityScore: number (0-100)
  experienceLevel: 'junior' | 'mid-level' | 'senior' | 'lead' | 'principal'
  yearsOfExperience: number
  assignedProjects: string[]
  salary: number
  availability: number (0-100)
}
```

### Financial Data
```typescript
{
  id: string
  projectId: string
  month: string
  revenue: number
  cost: number
  roi: number
  profit: number
}
```

## Usage Instructions

### Getting Started

1. **Launch the application** - Navigate to the homepage
2. **Login or Register** - Create an account or use demo credentials
   - Any email and password (6+ characters) will work in demo mode
3. **Explore the Dashboard** - View overall metrics and visualizations
4. **Manage Projects** - Add, edit, or delete projects
5. **Manage Employees** - Add team members and assign to projects

### Navigation

- **Dashboard** - Overview of all metrics and KPIs
- **Projects** - Full project portfolio management
- **Employees** - Team member and resource management

### Demo Features

The platform comes pre-loaded with:
- 15 sample projects across 7 departments
- 50 employee profiles with varied skills
- 12 months of historical financial data
- Automatic employee-to-project assignments
- Realistic metrics and distributions

## Key Benefits

1. **Centralized Project Management** - Single source of truth for all projects
2. **Data-Driven Decisions** - Analytics and insights based on real data
3. **Proactive Risk Management** - Visual identification of high-risk projects
4. **Resource Optimization** - Track team allocation and availability
5. **Financial Transparency** - Clear visibility into costs and ROI
6. **Performance Tracking** - Real-time metrics and KPIs
7. **Department Insights** - Comparative performance analysis

## Future Enhancements

For production deployment, consider:

1. **Backend Integration**
   - Replace localStorage with real database (MongoDB/PostgreSQL)
   - Implement RESTful API with Node.js/Express
   - Add authentication with JWT tokens
   - Implement role-based access control

2. **Advanced Features**
   - Real-time collaboration
   - Document management
   - Gantt chart visualization
   - Automated reporting
   - Email notifications
   - Calendar integration
   - Export to PDF/Excel
   - Mobile responsive views
   - Dark mode

3. **Security**
   - Data encryption
   - Secure API endpoints
   - Input validation
   - CSRF protection
   - Rate limiting

4. **Analytics Enhancements**
   - Historical trend analysis
   - Predictive analytics
   - Custom reports
   - Data export capabilities

## Technical Notes

- **Data Persistence**: Uses localStorage to simulate backend (not suitable for production)
- **Authentication**: Simple session-based (implement JWT in production)
- **Scalability**: Current implementation handles 100s of records (scale backend for production)

## Performance

- **Initial Load**: Fast with lazy loading
- **Data Operations**: O(n) complexity for filtering/searching
- **Charts**: Optimized with Recharts
- **Responsive**: Works on desktop, tablet, and mobile

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This is a demonstration project showcasing full-stack development capabilities with project portfolio management.
