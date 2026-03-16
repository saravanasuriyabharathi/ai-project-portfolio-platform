// Type definitions for the Project Portfolio Management Platform

export type ProjectStatus = 'planning' | 'active' | 'on-hold' | 'completed' | 'cancelled';
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type ExperienceLevel = 'junior' | 'mid-level' | 'senior' | 'lead' | 'principal';

export interface Project {
  id: string;
  name: string;
  department: string;
  budget: number;
  actualCost: number;
  startDate: string;
  endDate: string;
  status: ProjectStatus;
  riskLevel: RiskLevel;
  completionPercentage: number;
  revenue: number;
  teamSize: number;
  complexity: number; // 1-10
  description: string;
  assignedEmployees: string[]; // Employee IDs
  createdAt: string;
  updatedAt: string;
}

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  department: string;
  skills: string[];
  productivityScore: number; // 0-100
  experienceLevel: ExperienceLevel;
  yearsOfExperience: number;
  assignedProjects: string[]; // Project IDs
  salary: number;
  availability: number; // 0-100 (percentage available)
  createdAt: string;
  updatedAt: string;
}

export interface FinancialData {
  id: string;
  projectId: string;
  month: string;
  revenue: number;
  cost: number;
  roi: number;
  profit: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'user';
  createdAt: string;
}

export interface DashboardMetrics {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalBudget: number;
  totalRevenue: number;
  averageROI: number;
  totalEmployees: number;
  resourceUtilization: number;
  highRiskProjects: number;
  projectCompletionRate: number;
}

export interface DepartmentPerformance {
  department: string;
  projectCount: number;
  totalBudget: number;
  totalRevenue: number;
  averageROI: number;
  employeeCount: number;
  completionRate: number;
}