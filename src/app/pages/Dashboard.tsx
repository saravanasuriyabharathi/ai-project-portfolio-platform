import { useMemo } from 'react';
import { Layout } from '../components/Layout';
import { MetricCard } from '../components/MetricCard';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { getDashboardMetrics, getProjects, getFinancialData, getDepartmentPerformance } from '../services/dataService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { FolderKanban, DollarSign, Users, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'];

export function Dashboard() {
  const metrics = getDashboardMetrics();
  const projects = getProjects();
  const financialData = getFinancialData();
  const deptPerformance = getDepartmentPerformance();

  const statusDistribution = useMemo(() => {
    const distribution = projects.reduce((acc, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(distribution).map(([name, value], idx) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1).replace('-', ' '),
      value,
      id: `status-${name}-${idx}`
    }));
  }, [projects]);

  const riskDistribution = useMemo(() => {
    const distribution = projects.reduce((acc, p) => {
      acc[p.riskLevel] = (acc[p.riskLevel] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(distribution).map(([name, value], idx) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
      id: `risk-${name}-${idx}`
    }));
  }, [projects]);

  const monthlyRevenue = useMemo(() => {
    const grouped = financialData.reduce((acc, fd) => {
      if (!acc[fd.month]) {
        acc[fd.month] = { month: fd.month, revenue: 0, cost: 0 };
      }
      acc[fd.month].revenue += fd.revenue;
      acc[fd.month].cost += fd.cost;
      return acc;
    }, {} as Record<string, { month: string; revenue: number; cost: number }>);

    return Object.values(grouped)
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-6)
      .map((d, idx) => ({ ...d, id: `revenue-${d.month}-${idx}` }));
  }, [financialData]);

  const topDepartments = useMemo(() => {
    return deptPerformance.slice(0, 7).map((d, idx) => ({ 
      ...d, 
      id: `dept-${d.department}-${idx}` 
    }));
  }, [deptPerformance]);

  return (
    <Layout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">Project portfolio performance and key metrics</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <MetricCard
            title="Total Projects"
            value={metrics.totalProjects}
            icon={FolderKanban}
            description={`${metrics.activeProjects} active projects`}
          />
          <MetricCard
            title="Total Revenue"
            value={`$${(metrics.totalRevenue / 1000000).toFixed(2)}M`}
            icon={DollarSign}
            description={`Budget: $${(metrics.totalBudget / 1000000).toFixed(2)}M`}
          />
          <MetricCard
            title="Average ROI"
            value={`${metrics.averageROI.toFixed(1)}%`}
            icon={TrendingUp}
            description="Return on investment"
          />
          <MetricCard
            title="Total Employees"
            value={metrics.totalEmployees}
            icon={Users}
            description={`${metrics.resourceUtilization.toFixed(0)}% utilized`}
          />
          <MetricCard
            title="Completion Rate"
            value={`${metrics.projectCompletionRate.toFixed(0)}%`}
            icon={CheckCircle2}
            description={`${metrics.completedProjects} completed`}
          />
          <MetricCard
            title="High Risk Projects"
            value={metrics.highRiskProjects}
            icon={AlertTriangle}
            description="Requires attention"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Project Status */}
          <Card>
            <CardHeader>
              <CardTitle>Project Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ${entry.value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`status-cell-${entry.name}-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Risk Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Level Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={riskDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Revenue Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue vs Cost Trend (Last 6 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Revenue" />
                  <Line type="monotone" dataKey="cost" stroke="#ef4444" strokeWidth={2} name="Cost" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Department Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Department Performance (by Revenue)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={topDepartments} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                  <YAxis dataKey="department" type="category" width={100} />
                  <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                  <Bar dataKey="totalRevenue" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Department Performance Table */}
        <Card>
          <CardHeader>
            <CardTitle>Department Performance Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Department</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">Projects</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">Employees</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">Budget</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">Revenue</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">ROI</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">Completion</th>
                  </tr>
                </thead>
                <tbody>
                  {deptPerformance.map((dept) => (
                    <tr key={dept.department} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{dept.department}</td>
                      <td className="text-right py-3 px-4">{dept.projectCount}</td>
                      <td className="text-right py-3 px-4">{dept.employeeCount}</td>
                      <td className="text-right py-3 px-4">${(dept.totalBudget / 1000).toFixed(0)}k</td>
                      <td className="text-right py-3 px-4">${(dept.totalRevenue / 1000).toFixed(0)}k</td>
                      <td className="text-right py-3 px-4">
                        <span className={dept.averageROI >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {dept.averageROI.toFixed(1)}%
                        </span>
                      </td>
                      <td className="text-right py-3 px-4">{dept.completionRate.toFixed(0)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}