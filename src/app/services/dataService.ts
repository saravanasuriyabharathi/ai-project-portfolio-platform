// Data Service - Manages local storage and data operations
// In production, this would make API calls to Node.js/Express backend

import { Project, Employee, FinancialData, User, DashboardMetrics, DepartmentPerformance } from '../types';
import { generateMockProjects, generateMockEmployees, generateFinancialData, assignEmployeesToProjects } from '../utils/mockData';

const STORAGE_KEYS = {
  PROJECTS: 'portfolio_projects',
  EMPLOYEES: 'portfolio_employees',
  FINANCIAL: 'portfolio_financial',
  USER: 'portfolio_user'
};

// Initialize data if not exists
function initializeData() {
  if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
    const projects = generateMockProjects(15);
    const employees = generateMockEmployees(50);
    assignEmployeesToProjects(projects, employees);
    const financial = generateFinancialData(projects);
    
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
    localStorage.setItem(STORAGE_KEYS.FINANCIAL, JSON.stringify(financial));
  }
}

// User Authentication
export function login(email: string, password: string): User | null {
  // Mock authentication
  if (password.length >= 6) {
    const user: User = {
      id: 'user-1',
      email,
      name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      role: 'admin',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  }
  return null;
}

export function register(email: string, password: string, name: string): User | null {
  // Mock registration
  if (password.length >= 6) {
    const user: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      role: 'user',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  }
  return null;
}

export function logout() {
  localStorage.removeItem(STORAGE_KEYS.USER);
}

export function getCurrentUser(): User | null {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER);
  return userStr ? JSON.parse(userStr) : null;
}

// Projects CRUD
export function getProjects(): Project[] {
  initializeData();
  const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  return data ? JSON.parse(data) : [];
}

export function getProject(id: string): Project | undefined {
  const projects = getProjects();
  return projects.find(p => p.id === id);
}

export function createProject(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project {
  const projects = getProjects();
  const newProject: Project = {
    ...project,
    id: `proj-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  projects.push(newProject);
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  return newProject;
}

export function updateProject(id: string, updates: Partial<Project>): Project | null {
  const projects = getProjects();
  const index = projects.findIndex(p => p.id === id);
  if (index === -1) return null;
  
  projects[index] = {
    ...projects[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  return projects[index];
}

export function deleteProject(id: string): boolean {
  const projects = getProjects();
  const filtered = projects.filter(p => p.id !== id);
  if (filtered.length === projects.length) return false;
  
  // Remove from employees' assigned projects
  const employees = getEmployees();
  employees.forEach(emp => {
    emp.assignedProjects = emp.assignedProjects.filter(pid => pid !== id);
  });
  localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
  
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(filtered));
  return true;
}

// Employees CRUD
export function getEmployees(): Employee[] {
  initializeData();
  const data = localStorage.getItem(STORAGE_KEYS.EMPLOYEES);
  return data ? JSON.parse(data) : [];
}

export function getEmployee(id: string): Employee | undefined {
  const employees = getEmployees();
  return employees.find(e => e.id === id);
}

export function createEmployee(employee: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>): Employee {
  const employees = getEmployees();
  const newEmployee: Employee = {
    ...employee,
    id: `emp-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  employees.push(newEmployee);
  localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
  return newEmployee;
}

export function updateEmployee(id: string, updates: Partial<Employee>): Employee | null {
  const employees = getEmployees();
  const index = employees.findIndex(e => e.id === id);
  if (index === -1) return null;
  
  employees[index] = {
    ...employees[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
  return employees[index];
}

export function deleteEmployee(id: string): boolean {
  const employees = getEmployees();
  const filtered = employees.filter(e => e.id !== id);
  if (filtered.length === employees.length) return false;
  
  // Remove from projects
  const projects = getProjects();
  projects.forEach(proj => {
    proj.assignedEmployees = proj.assignedEmployees.filter(eid => eid !== id);
  });
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  
  localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(filtered));
  return true;
}

// Financial Data
export function getFinancialData(): FinancialData[] {
  initializeData();
  const data = localStorage.getItem(STORAGE_KEYS.FINANCIAL);
  return data ? JSON.parse(data) : [];
}

export function getFinancialDataByProject(projectId: string): FinancialData[] {
  const data = getFinancialData();
  return data.filter(f => f.projectId === projectId);
}

// Dashboard Metrics
export function getDashboardMetrics(): DashboardMetrics {
  const projects = getProjects();
  const employees = getEmployees();
  
  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status === 'active').length;
  const completedProjects = projects.filter(p => p.status === 'completed').length;
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
  const totalRevenue = projects.reduce((sum, p) => sum + p.revenue, 0);
  const totalCost = projects.reduce((sum, p) => sum + p.actualCost, 0);
  const averageROI = totalCost > 0 ? ((totalRevenue - totalCost) / totalCost) * 100 : 0;
  const totalEmployees = employees.length;
  const highRiskProjects = projects.filter(p => p.riskLevel === 'high' || p.riskLevel === 'critical').length;
  const projectCompletionRate = totalProjects > 0 ? (completedProjects / totalProjects) * 100 : 0;
  
  // Resource utilization
  const totalCapacity = employees.length * 100; // 100% per employee
  const usedCapacity = employees.reduce((sum, e) => sum + (100 - e.availability), 0);
  const resourceUtilization = totalCapacity > 0 ? (usedCapacity / totalCapacity) * 100 : 0;
  
  return {
    totalProjects,
    activeProjects,
    completedProjects,
    totalBudget,
    totalRevenue,
    averageROI,
    totalEmployees,
    resourceUtilization,
    highRiskProjects,
    projectCompletionRate
  };
}

// Department Performance
export function getDepartmentPerformance(): DepartmentPerformance[] {
  const projects = getProjects();
  const employees = getEmployees();
  
  const departments = new Set(projects.map(p => p.department));
  
  return Array.from(departments).map(dept => {
    const deptProjects = projects.filter(p => p.department === dept);
    const deptEmployees = employees.filter(e => e.department === dept);
    const completedProjects = deptProjects.filter(p => p.status === 'completed').length;
    
    const totalBudget = deptProjects.reduce((sum, p) => sum + p.budget, 0);
    const totalRevenue = deptProjects.reduce((sum, p) => sum + p.revenue, 0);
    const totalCost = deptProjects.reduce((sum, p) => sum + p.actualCost, 0);
    const averageROI = totalCost > 0 ? ((totalRevenue - totalCost) / totalCost) * 100 : 0;
    const completionRate = deptProjects.length > 0 ? (completedProjects / deptProjects.length) * 100 : 0;
    
    return {
      department: dept,
      projectCount: deptProjects.length,
      totalBudget,
      totalRevenue,
      averageROI,
      employeeCount: deptEmployees.length,
      completionRate
    };
  }).sort((a, b) => b.totalRevenue - a.totalRevenue);
}

// Assign employee to project
export function assignEmployeeToProject(employeeId: string, projectId: string): boolean {
  const employee = getEmployee(employeeId);
  const project = getProject(projectId);
  
  if (!employee || !project) return false;
  
  if (!project.assignedEmployees.includes(employeeId)) {
    project.assignedEmployees.push(employeeId);
    updateProject(projectId, { assignedEmployees: project.assignedEmployees });
  }
  
  if (!employee.assignedProjects.includes(projectId)) {
    employee.assignedProjects.push(projectId);
    updateEmployee(employeeId, { assignedProjects: employee.assignedProjects });
  }
  
  return true;
}

// Remove employee from project
export function removeEmployeeFromProject(employeeId: string, projectId: string): boolean {
  const employee = getEmployee(employeeId);
  const project = getProject(projectId);
  
  if (!employee || !project) return false;
  
  const newAssignedEmployees = project.assignedEmployees.filter(id => id !== employeeId);
  updateProject(projectId, { assignedEmployees: newAssignedEmployees });
  
  const newAssignedProjects = employee.assignedProjects.filter(id => id !== projectId);
  updateEmployee(employeeId, { assignedProjects: newAssignedProjects });
  
  return true;
}
