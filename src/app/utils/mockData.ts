// Mock data generation for the platform
import { Project, Employee, FinancialData } from '../types';

const departments = ['Engineering', 'Marketing', 'Sales', 'Operations', 'Product', 'Finance', 'HR'];
const skills = ['React', 'Node.js', 'Python', 'Data Analysis', 'Project Management', 'UX Design', 'DevOps', 'Marketing', 'Sales', 'Finance', 'Leadership', 'Machine Learning', 'Cloud Architecture'];
const projectNames = [
  'Digital Transformation Initiative',
  'Customer Portal Redesign',
  'AI Analytics Platform',
  'Mobile App Development',
  'Cloud Migration Project',
  'Marketing Automation System',
  'ERP System Upgrade',
  'Data Warehouse Implementation',
  'CRM Integration',
  'Cybersecurity Enhancement',
  'E-commerce Platform',
  'Business Intelligence Dashboard',
  'Supply Chain Optimization',
  'Employee Self-Service Portal',
  'API Gateway Implementation'
];

const firstNames = ['John', 'Sarah', 'Michael', 'Emily', 'David', 'Jessica', 'James', 'Lisa', 'Robert', 'Jennifer', 'William', 'Michelle', 'Richard', 'Amanda', 'Daniel'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Wilson', 'Anderson', 'Taylor', 'Thomas', 'Moore'];

function randomDate(start: Date, end: Date): string {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString().split('T')[0];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

export function generateMockProjects(count: number = 15): Project[] {
  const projects: Project[] = [];
  const statuses: Project['status'][] = ['planning', 'active', 'on-hold', 'completed', 'cancelled'];
  const risks: Project['riskLevel'][] = ['low', 'medium', 'high', 'critical'];

  for (let i = 0; i < count; i++) {
    const budget = randomInt(50000, 2000000);
    const actualCost = budget * (0.5 + Math.random() * 0.7);
    const revenue = budget * (0.8 + Math.random() * 1.5);
    const status = randomElement(statuses);
    const completionPercentage = status === 'completed' ? 100 : 
                                  status === 'cancelled' ? randomInt(10, 60) :
                                  status === 'planning' ? randomInt(0, 20) :
                                  randomInt(20, 90);

    const startDate = randomDate(new Date(2024, 0, 1), new Date(2025, 6, 1));
    const endDate = randomDate(new Date(startDate), new Date(2026, 11, 31));

    projects.push({
      id: `proj-${i + 1}`,
      name: projectNames[i] || `Project ${i + 1}`,
      department: randomElement(departments),
      budget,
      actualCost,
      startDate,
      endDate,
      status,
      riskLevel: randomElement(risks),
      completionPercentage,
      revenue,
      teamSize: randomInt(3, 15),
      complexity: randomInt(1, 10),
      description: `Strategic initiative for ${projectNames[i]?.toLowerCase() || 'business growth'}`,
      assignedEmployees: [],
      createdAt: new Date(Date.now() - randomInt(1, 365) * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  return projects;
}

export function generateMockEmployees(count: number = 50): Employee[] {
  const employees: Employee[] = [];
  const experienceLevels: Employee['experienceLevel'][] = ['junior', 'mid-level', 'senior', 'lead', 'principal'];

  for (let i = 0; i < count; i++) {
    const firstName = randomElement(firstNames);
    const lastName = randomElement(lastNames);
    const expLevel = randomElement(experienceLevels);
    const yearsOfExperience = expLevel === 'junior' ? randomInt(0, 3) :
                              expLevel === 'mid-level' ? randomInt(3, 6) :
                              expLevel === 'senior' ? randomInt(6, 10) :
                              expLevel === 'lead' ? randomInt(10, 15) :
                              randomInt(15, 25);

    employees.push({
      id: `emp-${i + 1}`,
      employeeId: `EMP${String(1000 + i).padStart(4, '0')}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@company.com`,
      department: randomElement(departments),
      skills: Array.from({ length: randomInt(3, 8) }, () => randomElement(skills)).filter((v, i, a) => a.indexOf(v) === i),
      productivityScore: randomInt(60, 100),
      experienceLevel: expLevel,
      yearsOfExperience,
      assignedProjects: [],
      salary: expLevel === 'junior' ? randomInt(50000, 70000) :
              expLevel === 'mid-level' ? randomInt(70000, 100000) :
              expLevel === 'senior' ? randomInt(100000, 140000) :
              expLevel === 'lead' ? randomInt(140000, 180000) :
              randomInt(180000, 250000),
      availability: randomInt(40, 100),
      createdAt: new Date(Date.now() - randomInt(1, 730) * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  return employees;
}

export function generateFinancialData(projects: Project[]): FinancialData[] {
  const financialData: FinancialData[] = [];
  const months = ['2025-01', '2025-02', '2025-03', '2025-04', '2025-05', '2025-06', '2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12'];

  projects.forEach(project => {
    months.forEach(month => {
      const monthlyRevenue = project.revenue / 12 + (Math.random() - 0.5) * 10000;
      const monthlyCost = project.actualCost / 12 + (Math.random() - 0.5) * 5000;
      const profit = monthlyRevenue - monthlyCost;
      const roi = monthlyCost > 0 ? (profit / monthlyCost) * 100 : 0;

      financialData.push({
        id: `fin-${project.id}-${month}`,
        projectId: project.id,
        month,
        revenue: monthlyRevenue,
        cost: monthlyCost,
        roi,
        profit
      });
    });
  });

  return financialData;
}

export function assignEmployeesToProjects(projects: Project[], employees: Employee[]): void {
  // Reset assignments
  projects.forEach(p => p.assignedEmployees = []);
  employees.forEach(e => e.assignedProjects = []);

  // Assign employees to projects
  projects.forEach(project => {
    const deptEmployees = employees.filter(e => e.department === project.department);
    const otherEmployees = employees.filter(e => e.department !== project.department);
    
    // Assign 60% from same department, 40% from others
    const teamSize = project.teamSize;
    const sameDeptCount = Math.min(Math.ceil(teamSize * 0.6), deptEmployees.length);
    const otherDeptCount = teamSize - sameDeptCount;

    const assigned = [
      ...deptEmployees.sort(() => 0.5 - Math.random()).slice(0, sameDeptCount),
      ...otherEmployees.sort(() => 0.5 - Math.random()).slice(0, otherDeptCount)
    ];

    assigned.forEach(emp => {
      if (!project.assignedEmployees.includes(emp.id)) {
        project.assignedEmployees.push(emp.id);
      }
      if (!emp.assignedProjects.includes(project.id)) {
        emp.assignedProjects.push(project.id);
      }
    });
  });
}
