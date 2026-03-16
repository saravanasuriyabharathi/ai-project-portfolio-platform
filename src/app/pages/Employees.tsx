import { useState } from 'react';
import { Layout } from '../components/Layout';
import { EmployeeForm } from '../components/EmployeeForm';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { getEmployees, createEmployee, updateEmployee, deleteEmployee, getProjects } from '../services/dataService';
import { Employee } from '../types';
import { Plus, Pencil, Trash2, Search, Mail } from 'lucide-react';
import { toast } from 'sonner';

export function Employees() {
  const [employees, setEmployees] = useState(getEmployees());
  const projects = getProjects();
  const [formOpen, setFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | undefined>();
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [experienceFilter, setExperienceFilter] = useState<string>('all');

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         employee.employeeId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment = departmentFilter === 'all' || employee.department === departmentFilter;
    const matchesExperience = experienceFilter === 'all' || employee.experienceLevel === experienceFilter;
    return matchesSearch && matchesDepartment && matchesExperience;
  });

  const departments = Array.from(new Set(employees.map(e => e.department)));

  const handleCreate = (employeeData: Partial<Employee>) => {
    createEmployee(employeeData as Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>);
    setEmployees(getEmployees());
    toast.success('Employee added successfully!');
  };

  const handleUpdate = (employeeData: Partial<Employee>) => {
    if (editingEmployee) {
      updateEmployee(editingEmployee.id, employeeData);
      setEmployees(getEmployees());
      setEditingEmployee(undefined);
      toast.success('Employee updated successfully!');
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      deleteEmployee(id);
      setEmployees(getEmployees());
      toast.success('Employee deleted successfully!');
    }
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setFormOpen(true);
  };

  const getExperienceColor = (level: Employee['experienceLevel']) => {
    switch (level) {
      case 'junior': return 'bg-blue-100 text-blue-800';
      case 'mid-level': return 'bg-green-100 text-green-800';
      case 'senior': return 'bg-purple-100 text-purple-800';
      case 'lead': return 'bg-orange-100 text-orange-800';
      case 'principal': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Employee & Resource Management</h1>
            <p className="text-gray-600 mt-1">Manage team members and track resource allocation</p>
          </div>
          <Button onClick={() => { setEditingEmployee(undefined); setFormOpen(true); }}>
            <Plus className="h-4 w-4 mr-2" />
            Add Employee
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search employees..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={experienceFilter} onValueChange={setExperienceFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Experience Levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="junior">Junior</SelectItem>
                  <SelectItem value="mid-level">Mid-Level</SelectItem>
                  <SelectItem value="senior">Senior</SelectItem>
                  <SelectItem value="lead">Lead</SelectItem>
                  <SelectItem value="principal">Principal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Employees Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredEmployees.map(employee => {
            const assignedProjects = projects.filter(p => employee.assignedProjects.includes(p.id));
            
            return (
              <Card key={employee.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
                        {employee.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg text-gray-900 truncate">{employee.name}</h3>
                        <p className="text-sm text-gray-600">{employee.employeeId}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(employee)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(employee.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{employee.email}</span>
                    </div>

                    <div className="flex gap-2">
                      <Badge>{employee.department}</Badge>
                      <Badge className={getExperienceColor(employee.experienceLevel)}>
                        {employee.experienceLevel.replace('-', ' ')}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t">
                      <div>
                        <p className="text-xs text-gray-500">Experience</p>
                        <p className="text-sm font-medium">{employee.yearsOfExperience} years</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Productivity</p>
                        <p className="text-sm font-medium">{employee.productivityScore}/100</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Availability</p>
                        <p className="text-sm font-medium">{employee.availability}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Projects</p>
                        <p className="text-sm font-medium">{employee.assignedProjects.length}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t">
                      <p className="text-xs text-gray-500 mb-2">Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {employee.skills.slice(0, 4).map(skill => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {employee.skills.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{employee.skills.length - 4} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {assignedProjects.length > 0 && (
                      <div className="pt-2 border-t">
                        <p className="text-xs text-gray-500 mb-2">Assigned Projects</p>
                        <div className="space-y-1">
                          {assignedProjects.slice(0, 2).map(project => (
                            <p key={project.id} className="text-sm text-gray-700 truncate">
                              • {project.name}
                            </p>
                          ))}
                          {assignedProjects.length > 2 && (
                            <p className="text-xs text-gray-500">+{assignedProjects.length - 2} more</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredEmployees.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No employees found matching your criteria.</p>
          </div>
        )}

        <EmployeeForm
          open={formOpen}
          onClose={() => { setFormOpen(false); setEditingEmployee(undefined); }}
          onSubmit={editingEmployee ? handleUpdate : handleCreate}
          initialData={editingEmployee}
        />
      </div>
    </Layout>
  );
}
