import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell,
  ResponsiveContainer
} from 'recharts';
import { 
  Users,
  Settings,
  TrendingUp, 
  TrendingDown, 
  Database,
  Shield,
  Activity,
  UserPlus,
  UserMinus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Crown,
  Briefcase,
  Home as HomeIcon,
  Calendar,
  BarChart3,
  Globe,
  Server
} from "lucide-react";

interface AdminDashboardProps {
  currentView: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentView }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Sample users data
  const usersData = [
    {
      id: 'U001',
      name: 'John Smith',
      email: 'john.smith@manufacturing.com',
      role: 'company',
      status: 'active',
      lastLogin: '2025-01-15 09:23',
      joinDate: '2024-08-15',
      facilities: 3,
      dataSubmissions: 47,
      complianceScore: 87
    },
    {
      id: 'U002',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@greenaudit.com',
      role: 'auditor',
      status: 'active',
      lastLogin: '2025-01-15 14:45',
      joinDate: '2024-09-22',
      facilities: 12,
      dataSubmissions: 89,
      complianceScore: 94
    },
    {
      id: 'U003',
      name: 'Mike Chen',
      email: 'mike.chen@homeowner.com',
      role: 'domestic',
      status: 'active',
      lastLogin: '2025-01-15 08:15',
      joinDate: '2024-11-10',
      facilities: 1,
      dataSubmissions: 23,
      complianceScore: 78
    },
    {
      id: 'U004',
      name: 'Lisa Brown',
      email: 'lisa.brown@admin.carbonplatform.com',
      role: 'admin',
      status: 'active',
      lastLogin: '2025-01-15 16:30',
      joinDate: '2024-06-01',
      facilities: 0,
      dataSubmissions: 156,
      complianceScore: 99
    },
    {
      id: 'U005',
      name: 'David Wilson',
      email: 'david.wilson@factory.com',
      role: 'company',
      status: 'inactive',
      lastLogin: '2025-01-10 11:22',
      joinDate: '2024-07-18',
      facilities: 2,
      dataSubmissions: 34,
      complianceScore: 72
    },
    {
      id: 'U006',
      name: 'Emma Davis',
      email: 'emma.davis@verifyco.com',
      role: 'auditor',
      status: 'pending',
      lastLogin: 'Never',
      joinDate: '2025-01-14',
      facilities: 0,
      dataSubmissions: 0,
      complianceScore: null
    },
    {
      id: 'U007',
      name: 'James Taylor',
      email: 'james.taylor@residence.com',
      role: 'domestic',
      status: 'active',
      lastLogin: '2025-01-14 19:45',
      joinDate: '2024-12-03',
      facilities: 1,
      dataSubmissions: 8,
      complianceScore: 65
    },
    {
      id: 'U008',
      name: 'Anna Martinez',
      email: 'anna.martinez@industrial.com',
      role: 'company',
      status: 'suspended',
      lastLogin: '2025-01-08 13:20',
      joinDate: '2024-05-25',
      facilities: 5,
      dataSubmissions: 78,
      complianceScore: 45
    }
  ];

  // User statistics data
  const userStatsData = [
    { month: 'Jul', company: 45, auditor: 12, domestic: 178, admin: 3 },
    { month: 'Aug', company: 52, auditor: 15, domestic: 234, admin: 3 },
    { month: 'Sep', company: 61, auditor: 18, domestic: 298, admin: 4 },
    { month: 'Oct', company: 78, auditor: 23, domestic: 367, admin: 4 },
    { month: 'Nov', company: 89, auditor: 28, domestic: 445, admin: 5 },
    { month: 'Dec', company: 104, auditor: 34, domestic: 523, admin: 5 },
    { month: 'Jan', company: 125, auditor: 42, domestic: 612, admin: 6 }
  ];

  const userRoleDistribution = [
    { name: 'Domestic Users', value: 612, color: '#10b981', percentage: 78.2 },
    { name: 'Company Users', value: 125, color: '#3b82f6', percentage: 16.0 },
    { name: 'Auditors', value: 42, color: '#f59e0b', percentage: 5.4 },
    { name: 'Administrators', value: 6, color: '#ef4444', percentage: 0.8 }
  ];

  const systemActivityData = [
    { hour: '00:00', logins: 12, dataUploads: 5, validations: 2 },
    { hour: '04:00', logins: 8, dataUploads: 3, validations: 1 },
    { hour: '08:00', logins: 145, dataUploads: 42, validations: 18 },
    { hour: '12:00', logins: 198, dataUploads: 67, validations: 31 },
    { hour: '16:00', logins: 156, dataUploads: 38, validations: 22 },
    { hour: '20:00', logins: 89, dataUploads: 15, validations: 8 }
  ];

  const platformMetrics = [
    { metric: 'Total Data Records', value: '2.4M', trend: '+15.2%', icon: Database, color: 'text-energy-wind' },
    { metric: 'API Calls (24h)', value: '147K', trend: '+8.7%', icon: Activity, color: 'text-eco-forest' },
    { metric: 'Storage Used', value: '847 GB', trend: '+12.1%', icon: Server, color: 'text-carbon-medium' },
    { metric: 'System Uptime', value: '99.97%', trend: '0%', icon: Shield, color: 'text-energy-solar' }
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-carbon-high text-white';
      case 'auditor': return 'bg-energy-solar text-white';
      case 'company': return 'bg-energy-wind text-white';
      case 'domestic': return 'bg-eco-forest text-white';
      default: return 'bg-carbon-neutral text-white';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-eco-forest text-white';
      case 'inactive': return 'bg-carbon-neutral text-white';
      case 'suspended': return 'bg-carbon-high text-white';
      case 'pending': return 'bg-energy-solar text-white';
      default: return 'bg-carbon-neutral text-white';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return Crown;
      case 'auditor': return Shield;
      case 'company': return Briefcase;
      case 'domestic': return HomeIcon;
      default: return Users;
    }
  };

  // Filter users based on search and filters
  const filteredUsers = usersData.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Dashboard Overview
  if (currentView === "overview") {
    const totalUsers = usersData.length;
    const activeUsers = usersData.filter(u => u.status === 'active').length;
    const newUsersThisMonth = usersData.filter(u => new Date(u.joinDate) >= new Date('2025-01-01')).length;

    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">System Overview</h1>
          <Badge variant="outline" className="bg-carbon-high/10 text-carbon-high border-carbon-high/20">
            Administrator Dashboard
          </Badge>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-energy-wind shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-energy-wind" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-energy-wind">{totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-eco-forest flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +{newUsersThisMonth} this month
                </span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-eco-forest shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Activity className="h-4 w-4 text-eco-forest" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-eco-forest">{activeUsers}</div>
              <p className="text-xs text-muted-foreground">
                {((activeUsers / totalUsers) * 100).toFixed(1)}% of total
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-energy-solar shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Data Records</CardTitle>
              <Database className="h-4 w-4 text-energy-solar" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-energy-solar">2.4M</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-eco-forest flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +15.2% growth
                </span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-carbon-offset shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">System Health</CardTitle>
              <Shield className="h-4 w-4 text-carbon-offset" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-carbon-offset">99.97%</div>
              <p className="text-xs text-muted-foreground">Uptime this month</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* User Growth Chart */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-energy-wind" />
                User Growth by Role
              </CardTitle>
              <CardDescription>Monthly user registration trends across all user types</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={userStatsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="domestic" fill="#10b981" name="Domestic" />
                  <Bar dataKey="company" fill="#3b82f6" name="Company" />
                  <Bar dataKey="auditor" fill="#f59e0b" name="Auditor" />
                  <Bar dataKey="admin" fill="#ef4444" name="Admin" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* User Role Distribution */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-carbon-offset" />
                User Role Distribution
              </CardTitle>
              <CardDescription>Current breakdown of user roles across the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={userRoleDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage }) => `${name} ${percentage.toFixed(1)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {userRoleDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                
                <div className="space-y-4">
                  {userRoleDistribution.map((role, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: role.color }}></div>
                        <span className="font-medium">{role.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">{role.value.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">{role.percentage.toFixed(1)}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Activity */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-eco-forest" />
              24-Hour System Activity
            </CardTitle>
            <CardDescription>Login patterns, data uploads, and validation activities throughout the day</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={systemActivityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="logins" stroke="#3b82f6" strokeWidth={3} name="User Logins" />
                <Line type="monotone" dataKey="dataUploads" stroke="#f59e0b" strokeWidth={3} name="Data Uploads" />
                <Line type="monotone" dataKey="validations" stroke="#10b981" strokeWidth={3} name="Validations" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Platform Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platformMetrics.map((metric, index) => (
            <Card key={index} className="shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{metric.metric}</p>
                    <p className="text-2xl font-bold">{metric.value}</p>
                    <p className={`text-sm flex items-center ${
                      metric.trend.startsWith('+') ? 'text-eco-forest' : 
                      metric.trend.startsWith('-') ? 'text-carbon-high' : 
                      'text-muted-foreground'
                    }`}>
                      {metric.trend !== '0%' && (
                        metric.trend.startsWith('+') ? 
                          <TrendingUp className="h-3 w-3 mr-1" /> : 
                          <TrendingDown className="h-3 w-3 mr-1" />
                      )}
                      {metric.trend}
                    </p>
                  </div>
                  <metric.icon className={`h-8 w-8 ${metric.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // User Management View
  if (currentView === "users") {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground flex items-center">
            <Users className="h-8 w-8 mr-3 text-energy-wind" />
            User Management
          </h1>
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center">
              <UserPlus className="h-4 w-4 mr-2" />
              Add User
            </Button>
            <Button className="bg-energy-wind text-white">
              Bulk Actions
            </Button>
          </div>
        </div>

        {/* User Statistics Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Users', value: usersData.length, color: 'bg-energy-wind', icon: Users },
            { label: 'Active', value: usersData.filter(u => u.status === 'active').length, color: 'bg-eco-forest', icon: CheckCircle },
            { label: 'Pending', value: usersData.filter(u => u.status === 'pending').length, color: 'bg-energy-solar', icon: AlertTriangle },
            { label: 'Suspended', value: usersData.filter(u => u.status === 'suspended').length, color: 'bg-carbon-high', icon: XCircle },
          ].map((stat, index) => (
            <Card key={index} className="shadow-md">
              <CardContent className="p-4 text-center">
                <stat.icon className={`h-6 w-6 mx-auto mb-2 ${stat.color.replace('bg-', 'text-')}`} />
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search and Filter */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Search and Filter Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email, or user ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-3 py-2 border border-input bg-background rounded-md text-sm"
              >
                <option value="all">All Roles</option>
                <option value="admin">Administrator</option>
                <option value="auditor">Auditor</option>
                <option value="company">Company</option>
                <option value="domestic">Domestic</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-input bg-background rounded-md text-sm"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>User Directory ({filteredUsers.length} users)</CardTitle>
            <CardDescription>Comprehensive user management and status tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-semibold">User</th>
                    <th className="text-center p-3 font-semibold">Role</th>
                    <th className="text-center p-3 font-semibold">Status</th>
                    <th className="text-center p-3 font-semibold">Last Login</th>
                    <th className="text-center p-3 font-semibold">Facilities</th>
                    <th className="text-center p-3 font-semibold">Submissions</th>
                    <th className="text-center p-3 font-semibold">Compliance</th>
                    <th className="text-center p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => {
                    const RoleIcon = getRoleIcon(user.role);
                    return (
                      <tr key={user.id} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="p-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-eco-mint to-eco-sage rounded-full flex items-center justify-center">
                              <span className="text-sm font-semibold text-eco-dark">
                                {user.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <div className="font-semibold">{user.name}</div>
                              <div className="text-sm text-muted-foreground">{user.email}</div>
                              <div className="text-xs text-muted-foreground">ID: {user.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="text-center p-3">
                          <div className="flex flex-col items-center space-y-1">
                            <RoleIcon className="h-4 w-4 text-muted-foreground" />
                            <Badge className={getRoleColor(user.role)}>
                              {user.role}
                            </Badge>
                          </div>
                        </td>
                        <td className="text-center p-3">
                          <Badge className={getStatusColor(user.status)}>
                            {user.status}
                          </Badge>
                        </td>
                        <td className="text-center p-3 text-sm">
                          <div>{user.lastLogin}</div>
                          <div className="text-xs text-muted-foreground">
                            Joined: {user.joinDate}
                          </div>
                        </td>
                        <td className="text-center p-3">
                          <div className="font-semibold">{user.facilities}</div>
                        </td>
                        <td className="text-center p-3">
                          <div className="font-semibold">{user.dataSubmissions}</div>
                        </td>
                        <td className="text-center p-3">
                          {user.complianceScore ? (
                            <div className={`font-semibold ${
                              user.complianceScore >= 85 ? 'text-eco-forest' :
                              user.complianceScore >= 70 ? 'text-energy-solar' :
                              user.complianceScore >= 50 ? 'text-carbon-medium' :
                              'text-carbon-high'
                            }`}>
                              {user.complianceScore}%
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </td>
                        <td className="text-center p-3">
                          <div className="flex justify-center gap-1">
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <MoreHorizontal className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* User Activity Analytics */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>User Registration Trends</CardTitle>
              <CardDescription>New user signups by role over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={userStatsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="company" fill="#3b82f6" name="Company" />
                  <Bar dataKey="domestic" fill="#10b981" name="Domestic" />
                  <Bar dataKey="auditor" fill="#f59e0b" name="Auditor" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>User Engagement Metrics</CardTitle>
              <CardDescription>Activity levels across different user segments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-eco-light/20 rounded-lg">
                  <Activity className="h-6 w-6 mx-auto mb-2 text-eco-forest" />
                  <div className="text-xl font-bold text-eco-forest">87%</div>
                  <div className="text-sm text-muted-foreground">Daily Active</div>
                </div>
                <div className="text-center p-4 bg-energy-wind/20 rounded-lg">
                  <Calendar className="h-6 w-6 mx-auto mb-2 text-energy-wind" />
                  <div className="text-xl font-bold text-energy-wind">94%</div>
                  <div className="text-sm text-muted-foreground">Monthly Active</div>
                </div>
                <div className="text-center p-4 bg-energy-solar/20 rounded-lg">
                  <BarChart3 className="h-6 w-6 mx-auto mb-2 text-energy-solar" />
                  <div className="text-xl font-bold text-energy-solar">76%</div>
                  <div className="text-sm text-muted-foreground">Data Contributors</div>
                </div>
                <div className="text-center p-4 bg-carbon-offset/20 rounded-lg">
                  <Globe className="h-6 w-6 mx-auto mb-2 text-carbon-offset" />
                  <div className="text-xl font-bold text-carbon-offset">23</div>
                  <div className="text-sm text-muted-foreground">Countries</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Default fallback for other views
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-foreground mb-6">
        {currentView.charAt(0).toUpperCase() + currentView.slice(1)}
      </h1>
      <Card className="shadow-lg">
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">This section is under development.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;