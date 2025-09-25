import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  Factory,
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Upload, 
  FileText, 
  Shield,
  BarChart3,
  Search,
  Filter,
  Download,
  Eye,
  Clock,
  Users,
  Zap,
  Leaf,
  Target,
  Award,
  AlertCircle,
  XCircle,
  Database,
  Calendar
} from "lucide-react";

interface IndustryDashboardProps {
  currentView: string;
}

const IndustryDashboard: React.FC<IndustryDashboardProps> = ({ currentView }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Sample analytics data
  const monthlyEmissionsData = [
    { month: 'Jan', scope1: 2847, scope2: 1523, scope3: 3247, target: 7200, actual: 7617 },
    { month: 'Feb', scope1: 2654, scope2: 1456, scope3: 3128, target: 7000, actual: 7238 },
    { month: 'Mar', scope1: 2398, scope2: 1342, scope3: 2987, target: 6800, actual: 6727 },
    { month: 'Apr', scope1: 2156, scope2: 1289, scope3: 2847, target: 6600, actual: 6292 },
    { month: 'May', scope1: 1987, scope2: 1198, scope3: 2654, target: 6400, actual: 5839 },
    { month: 'Jun', scope1: 1834, scope2: 1145, scope3: 2498, target: 6200, actual: 5477 },
  ];

  const emissionsBySourceData = [
    { name: 'Manufacturing', value: 42, color: '#ef4444', amount: 2304 },
    { name: 'Transportation', value: 28, color: '#f59e0b', amount: 1536 },
    { name: 'Energy', value: 18, color: '#3b82f6', amount: 988 },
    { name: 'Waste', value: 8, color: '#10b981', amount: 439 },
    { name: 'Other', value: 4, color: '#6b7280', amount: 210 },
  ];

  const facilitiesData = [
    { name: 'Plant A', emissions: 1847, efficiency: 87, status: 'excellent' },
    { name: 'Plant B', emissions: 2156, efficiency: 82, status: 'good' },
    { name: 'Plant C', emissions: 1634, efficiency: 91, status: 'excellent' },
    { name: 'Warehouse D', emissions: 892, efficiency: 78, status: 'fair' },
    { name: 'Office E', emissions: 234, efficiency: 94, status: 'excellent' },
  ];

  // Validation Queue Data
  const validationQueueData = [
    {
      id: 'VQ001',
      facility: 'Manufacturing Plant A',
      dataType: 'Monthly Emissions',
      submittedBy: 'John Smith',
      submissionDate: '2025-01-15',
      status: 'pending',
      priority: 'high',
      flags: ['Unusual spike', 'Missing documentation'],
      estimatedEmissions: 2847,
      previousMonth: 2654,
      variance: '+7.3%'
    },
    {
      id: 'VQ002',
      facility: 'Transportation Fleet',
      dataType: 'Fuel Consumption',
      submittedBy: 'Sarah Johnson',
      submissionDate: '2025-01-14',
      status: 'under_review',
      priority: 'medium',
      flags: ['Route optimization needed'],
      estimatedEmissions: 1523,
      previousMonth: 1598,
      variance: '-4.7%'
    },
    {
      id: 'VQ003',
      facility: 'Warehouse B',
      dataType: 'Energy Usage',
      submittedBy: 'Mike Chen',
      submissionDate: '2025-01-13',
      status: 'validated',
      priority: 'low',
      flags: [],
      estimatedEmissions: 892,
      previousMonth: 934,
      variance: '-4.5%'
    },
    {
      id: 'VQ004',
      facility: 'Office Complex',
      dataType: 'Waste Management',
      submittedBy: 'Lisa Brown',
      submissionDate: '2025-01-12',
      status: 'rejected',
      priority: 'medium',
      flags: ['Incomplete data', 'Calculation error'],
      estimatedEmissions: 234,
      previousMonth: 198,
      variance: '+18.2%'
    },
    {
      id: 'VQ005',
      facility: 'Plant C',
      dataType: 'Process Emissions',
      submittedBy: 'David Wilson',
      submissionDate: '2025-01-11',
      status: 'flagged',
      priority: 'high',
      flags: ['Equipment malfunction', 'Data anomaly'],
      estimatedEmissions: 1634,
      previousMonth: 1456,
      variance: '+12.2%'
    }
  ];

  // Audit Reports Data
  const auditReportsData = [
    {
      id: 'AR001',
      facility: 'Manufacturing Plant A',
      auditor: 'Green Compliance Ltd.',
      auditDate: '2025-01-10',
      status: 'completed',
      score: 87,
      findings: 3,
      recommendations: 5,
      complianceLevel: 'Good',
      nextAudit: '2025-04-10'
    },
    {
      id: 'AR002',
      facility: 'Transportation Fleet',
      auditor: 'EcoAudit Partners',
      auditDate: '2025-01-08',
      status: 'in_progress',
      score: null,
      findings: 1,
      recommendations: 2,
      complianceLevel: 'Pending',
      nextAudit: '2025-04-08'
    },
    {
      id: 'AR003',
      facility: 'Plant C',
      auditor: 'Carbon Verify Inc.',
      auditDate: '2025-01-05',
      status: 'completed',
      score: 94,
      findings: 1,
      recommendations: 2,
      complianceLevel: 'Excellent',
      nextAudit: '2025-04-05'
    }
  ];

  // Compliance Analysis Data
  const complianceData = [
    { regulation: 'EPA Clean Air Act', status: 'compliant', deadline: '2025-03-31', progress: 95 },
    { regulation: 'EU ETS Reporting', status: 'at_risk', deadline: '2025-02-28', progress: 72 },
    { regulation: 'ISO 14001 Standards', status: 'compliant', deadline: '2025-06-30', progress: 88 },
    { regulation: 'TCFD Disclosure', status: 'in_progress', deadline: '2025-04-15', progress: 65 },
    { regulation: 'SBTi Targets', status: 'compliant', deadline: '2025-12-31', progress: 78 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-carbon-medium text-white';
      case 'under_review': return 'bg-energy-wind text-white';
      case 'validated': return 'bg-eco-forest text-white';
      case 'rejected': return 'bg-carbon-high text-white';
      case 'flagged': return 'bg-carbon-high text-white';
      default: return 'bg-carbon-neutral text-white';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-carbon-high border-carbon-high';
      case 'medium': return 'text-carbon-medium border-carbon-medium';
      case 'low': return 'text-eco-forest border-eco-forest';
      default: return 'text-carbon-neutral border-carbon-neutral';
    }
  };

  const getComplianceColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'bg-eco-forest text-white';
      case 'at_risk': return 'bg-carbon-medium text-white';
      case 'in_progress': return 'bg-energy-wind text-white';
      case 'non_compliant': return 'bg-carbon-high text-white';
      default: return 'bg-carbon-neutral text-white';
    }
  };

  // Dashboard Overview
  if (currentView === "overview") {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">Carbon Emissions Overview</h1>
          <Badge variant="outline" className="bg-eco-forest/10 text-eco-forest border-eco-forest/20">
            Verified Data
          </Badge>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-carbon-high shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Emissions</CardTitle>
              <Factory className="h-4 w-4 text-carbon-high" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-carbon-high">5,477 tCO₂e</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-eco-forest flex items-center">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  -12% from last month
                </span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-eco-forest shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Carbon Score</CardTitle>
              <Leaf className="h-4 w-4 text-eco-forest" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-eco-forest">B+</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-eco-forest flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Improved from B
                </span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-energy-wind shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Reduction Target</CardTitle>
              <Target className="h-4 w-4 text-energy-wind" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-energy-wind">73%</div>
              <Progress value={73} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-1">
                On track for 2030 goals
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-energy-solar shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Validation Status</CardTitle>
              <Shield className="h-4 w-4 text-energy-solar" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-energy-solar">94%</div>
              <p className="text-xs text-muted-foreground">
                Data verified by auditors
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-energy-wind" />
                Monthly Emissions Trend
              </CardTitle>
              <CardDescription>Scope 1, 2, and 3 emissions tracking vs targets</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={monthlyEmissionsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="scope1" stackId="1" fill="#ef4444" name="Scope 1" />
                  <Area type="monotone" dataKey="scope2" stackId="1" fill="#f59e0b" name="Scope 2" />
                  <Area type="monotone" dataKey="scope3" stackId="1" fill="#3b82f6" name="Scope 3" />
                  <Line type="monotone" dataKey="target" stroke="#6b7280" strokeDasharray="5 5" name="Target" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2 text-carbon-offset" />
                Emissions by Source
              </CardTitle>
              <CardDescription>Breakdown of emission sources across facilities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={emissionsBySourceData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {emissionsBySourceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                
                <div className="space-y-3">
                  {emissionsBySourceData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{item.amount} tCO₂e</div>
                        <div className="text-sm text-muted-foreground">{item.value}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Facilities Performance */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Factory className="h-5 w-5 mr-2 text-carbon-neutral" />
              Facility Performance Overview
            </CardTitle>
            <CardDescription>Carbon performance across all facilities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {facilitiesData.map((facility, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className={`w-4 h-4 rounded-full ${
                      facility.status === 'excellent' ? 'bg-eco-forest' :
                      facility.status === 'good' ? 'bg-energy-solar' :
                      'bg-carbon-medium'
                    }`}></div>
                    <div>
                      <h4 className="font-semibold">{facility.name}</h4>
                      <p className="text-sm text-muted-foreground">{facility.emissions} tCO₂e monthly</p>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">Efficiency:</span>
                      <Badge className={`${
                        facility.status === 'excellent' ? 'bg-eco-forest text-white' :
                        facility.status === 'good' ? 'bg-energy-solar text-white' :
                        'bg-carbon-medium text-white'
                      }`}>
                        {facility.efficiency}%
                      </Badge>
                    </div>
                    <Progress value={facility.efficiency} className="w-20 h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Analytics & Reports View
  if (currentView === "analytics") {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground flex items-center">
            <BarChart3 className="h-8 w-8 mr-3 text-energy-wind" />
            Analytics & Reports
          </h1>
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
            <Button className="bg-energy-wind text-white">
              Generate Report
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Emissions Trend Analysis */}
          <Card className="shadow-lg xl:col-span-2">
            <CardHeader>
              <CardTitle>Detailed Emissions Trend Analysis</CardTitle>
              <CardDescription>Comprehensive view of all emission scopes and targets</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={monthlyEmissionsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="scope1" stroke="#ef4444" strokeWidth={3} name="Scope 1 (Direct)" />
                  <Line type="monotone" dataKey="scope2" stroke="#f59e0b" strokeWidth={3} name="Scope 2 (Energy)" />
                  <Line type="monotone" dataKey="scope3" stroke="#3b82f6" strokeWidth={3} name="Scope 3 (Indirect)" />
                  <Line type="monotone" dataKey="target" stroke="#6b7280" strokeDasharray="10 5" strokeWidth={2} name="Monthly Target" />
                  <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={3} name="Total Actual" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Facility Comparison */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Facility Emissions Comparison</CardTitle>
              <CardDescription>Performance ranking across all facilities</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={facilitiesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="emissions" fill="#3b82f6" name="Emissions (tCO₂e)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Key Performance Indicators</CardTitle>
              <CardDescription>Monthly performance summary</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-eco-light/20 rounded-lg">
                  <TrendingDown className="h-8 w-8 mx-auto mb-2 text-eco-forest" />
                  <div className="text-2xl font-bold text-eco-forest">-12.4%</div>
                  <div className="text-sm text-muted-foreground">Emission Reduction</div>
                </div>
                <div className="text-center p-4 bg-energy-solar/20 rounded-lg">
                  <Award className="h-8 w-8 mx-auto mb-2 text-energy-solar" />
                  <div className="text-2xl font-bold text-energy-solar">B+</div>
                  <div className="text-sm text-muted-foreground">Carbon Grade</div>
                </div>
                <div className="text-center p-4 bg-energy-wind/20 rounded-lg">
                  <Target className="h-8 w-8 mx-auto mb-2 text-energy-wind" />
                  <div className="text-2xl font-bold text-energy-wind">73%</div>
                  <div className="text-sm text-muted-foreground">Target Progress</div>
                </div>
                <div className="text-center p-4 bg-carbon-offset/20 rounded-lg">
                  <Shield className="h-8 w-8 mx-auto mb-2 text-carbon-offset" />
                  <div className="text-2xl font-bold text-carbon-offset">94%</div>
                  <div className="text-sm text-muted-foreground">Data Verified</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Validation Queue View
  if (currentView === "validation") {
    const filteredData = validationQueueData.filter(item => {
      const matchesSearch = item.facility.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.dataType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.submittedBy.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
      return matchesSearch && matchesFilter;
    });

    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground flex items-center">
            <Shield className="h-8 w-8 mr-3 text-energy-solar" />
            Validation Queue
          </h1>
          <Badge className="bg-carbon-medium text-white text-lg px-4 py-2">
            {filteredData.length} Records
          </Badge>
        </div>

        {/* Status Summary */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { status: 'pending', count: validationQueueData.filter(d => d.status === 'pending').length, color: 'bg-carbon-medium', icon: Clock },
            { status: 'under_review', count: validationQueueData.filter(d => d.status === 'under_review').length, color: 'bg-energy-wind', icon: Eye },
            { status: 'validated', count: validationQueueData.filter(d => d.status === 'validated').length, color: 'bg-eco-forest', icon: CheckCircle },
            { status: 'flagged', count: validationQueueData.filter(d => d.status === 'flagged').length, color: 'bg-carbon-high', icon: AlertTriangle },
            { status: 'rejected', count: validationQueueData.filter(d => d.status === 'rejected').length, color: 'bg-carbon-high', icon: XCircle },
          ].map((item) => (
            <Card key={item.status} className={`border-l-4 border-l-current shadow-md`} style={{ borderColor: item.color.replace('bg-', '') }}>
              <CardContent className="p-4 text-center">
                <item.icon className={`h-6 w-6 mx-auto mb-2 ${item.color.replace('bg-', 'text-')}`} />
                <div className="text-2xl font-bold">{item.count}</div>
                <div className="text-sm text-muted-foreground capitalize">{item.status.replace('_', ' ')}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search and Filter */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Filter and Search</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by facility, data type, or submitter..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-input bg-background rounded-md text-sm"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="under_review">Under Review</option>
                <option value="validated">Validated</option>
                <option value="flagged">Flagged</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Validation Queue Table */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Validation Queue Details</CardTitle>
            <CardDescription>Review and manage data validation requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-semibold">ID</th>
                    <th className="text-left p-3 font-semibold">Facility</th>
                    <th className="text-left p-3 font-semibold">Data Type</th>
                    <th className="text-left p-3 font-semibold">Submitter</th>
                    <th className="text-center p-3 font-semibold">Status</th>
                    <th className="text-center p-3 font-semibold">Priority</th>
                    <th className="text-right p-3 font-semibold">Emissions</th>
                    <th className="text-center p-3 font-semibold">Variance</th>
                    <th className="text-center p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((record) => (
                    <tr key={record.id} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="p-3 font-mono text-sm">{record.id}</td>
                      <td className="p-3">
                        <div>
                          <div className="font-semibold">{record.facility}</div>
                          <div className="text-sm text-muted-foreground">{record.submissionDate}</div>
                        </div>
                      </td>
                      <td className="p-3">{record.dataType}</td>
                      <td className="p-3">{record.submittedBy}</td>
                      <td className="text-center p-3">
                        <Badge className={getStatusColor(record.status)}>
                          {record.status.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="text-center p-3">
                        <Badge variant="outline" className={getPriorityColor(record.priority)}>
                          {record.priority}
                        </Badge>
                      </td>
                      <td className="text-right p-3">
                        <div className="font-semibold">{record.estimatedEmissions.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">tCO₂e</div>
                      </td>
                      <td className="text-center p-3">
                        <div className={`font-semibold ${
                          record.variance.startsWith('+') ? 'text-carbon-high' : 'text-eco-forest'
                        }`}>
                          {record.variance}
                        </div>
                      </td>
                      <td className="text-center p-3">
                        <div className="flex justify-center gap-1">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          {record.status === 'pending' && (
                            <>
                              <Button size="sm" className="bg-eco-forest text-white">
                                <CheckCircle className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="destructive">
                                <XCircle className="h-3 w-3" />
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Flags Summary */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Common Validation Issues</CardTitle>
            <CardDescription>Most frequent flags and issues found in submissions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { issue: 'Unusual spike', count: 8, severity: 'high' },
                { issue: 'Missing documentation', count: 6, severity: 'medium' },
                { issue: 'Calculation error', count: 4, severity: 'high' },
                { issue: 'Data anomaly', count: 3, severity: 'medium' },
                { issue: 'Incomplete data', count: 5, severity: 'low' },
                { issue: 'Equipment malfunction', count: 2, severity: 'high' },
              ].map((flag, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className={`h-4 w-4 ${
                      flag.severity === 'high' ? 'text-carbon-high' :
                      flag.severity === 'medium' ? 'text-carbon-medium' :
                      'text-carbon-neutral'
                    }`} />
                    <span className="text-sm">{flag.issue}</span>
                  </div>
                  <Badge variant="outline">{flag.count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Auditor Dashboard View
  if (currentView === "reports") {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground flex items-center">
            <FileText className="h-8 w-8 mr-3 text-carbon-offset" />
            Auditor Dashboard
          </h1>
          <Button className="bg-carbon-offset text-white">
            Schedule Audit
          </Button>
        </div>

        {/* Audit Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-eco-forest shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Audits</CardTitle>
              <CheckCircle className="h-4 w-4 text-eco-forest" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-eco-forest">12</div>
              <p className="text-xs text-muted-foreground">This quarter</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-energy-wind shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <Clock className="h-4 w-4 text-energy-wind" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-energy-wind">3</div>
              <p className="text-xs text-muted-foreground">Active audits</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-carbon-medium shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <Award className="h-4 w-4 text-carbon-medium" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-carbon-medium">87.5</div>
              <p className="text-xs text-muted-foreground">Out of 100</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-carbon-high shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Findings</CardTitle>
              <AlertTriangle className="h-4 w-4 text-carbon-high" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-carbon-high">5</div>
              <p className="text-xs text-muted-foreground">Require attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Audit Reports Table */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Recent Audit Reports</CardTitle>
            <CardDescription>Comprehensive audit results and compliance assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-semibold">Report ID</th>
                    <th className="text-left p-3 font-semibold">Facility</th>
                    <th className="text-left p-3 font-semibold">Auditor</th>
                    <th className="text-center p-3 font-semibold">Status</th>
                    <th className="text-center p-3 font-semibold">Score</th>
                    <th className="text-center p-3 font-semibold">Findings</th>
                    <th className="text-center p-3 font-semibold">Compliance</th>
                    <th className="text-center p-3 font-semibold">Next Audit</th>
                    <th className="text-center p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {auditReportsData.map((report) => (
                    <tr key={report.id} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="p-3 font-mono text-sm">{report.id}</td>
                      <td className="p-3">
                        <div>
                          <div className="font-semibold">{report.facility}</div>
                          <div className="text-sm text-muted-foreground">{report.auditDate}</div>
                        </div>
                      </td>
                      <td className="p-3 text-sm">{report.auditor}</td>
                      <td className="text-center p-3">
                        <Badge className={
                          report.status === 'completed' ? 'bg-eco-forest text-white' :
                          report.status === 'in_progress' ? 'bg-energy-wind text-white' :
                          'bg-carbon-neutral text-white'
                        }>
                          {report.status.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="text-center p-3">
                        {report.score ? (
                          <div className={`text-lg font-bold ${
                            report.score >= 90 ? 'text-eco-forest' :
                            report.score >= 75 ? 'text-energy-solar' :
                            report.score >= 60 ? 'text-carbon-medium' :
                            'text-carbon-high'
                          }`}>
                            {report.score}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </td>
                      <td className="text-center p-3">
                        <div className="flex flex-col items-center">
                          <span className="font-semibold">{report.findings}</span>
                          <span className="text-xs text-muted-foreground">{report.recommendations} rec.</span>
                        </div>
                      </td>
                      <td className="text-center p-3">
                        <Badge className={
                          report.complianceLevel === 'Excellent' ? 'bg-eco-forest text-white' :
                          report.complianceLevel === 'Good' ? 'bg-energy-solar text-white' :
                          report.complianceLevel === 'Fair' ? 'bg-carbon-medium text-white' :
                          'bg-energy-wind text-white'
                        }>
                          {report.complianceLevel}
                        </Badge>
                      </td>
                      <td className="text-center p-3 text-sm">{report.nextAudit}</td>
                      <td className="text-center p-3">
                        <div className="flex justify-center gap-1">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Audit Performance Chart */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Audit Scores Trend</CardTitle>
              <CardDescription>Performance improvement over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={[
                  { month: 'Jan', score: 82 },
                  { month: 'Feb', score: 85 },
                  { month: 'Mar', score: 87 },
                  { month: 'Apr', score: 84 },
                  { month: 'May', score: 89 },
                  { month: 'Jun', score: 91 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[70, 100]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} name="Audit Score" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Findings Breakdown</CardTitle>
              <CardDescription>Distribution of audit findings by severity</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Critical', value: 5, color: '#ef4444' },
                      { name: 'Major', value: 12, color: '#f59e0b' },
                      { name: 'Minor', value: 23, color: '#3b82f6' },
                      { name: 'Observations', value: 18, color: '#10b981' },
                    ]}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {[
                      { name: 'Critical', value: 5, color: '#ef4444' },
                      { name: 'Major', value: 12, color: '#f59e0b' },
                      { name: 'Minor', value: 23, color: '#3b82f6' },
                      { name: 'Observations', value: 18, color: '#10b981' },
                    ].map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Compliance Analysis View
  if (currentView === "upload") {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground flex items-center">
            <Shield className="h-8 w-8 mr-3 text-energy-solar" />
            Compliance Analysis
          </h1>
          <Badge className="bg-energy-solar text-white text-lg px-4 py-2">
            5 Regulations Tracked
          </Badge>
        </div>

        {/* Compliance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-l-4 border-l-eco-forest shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Fully Compliant</p>
                  <p className="text-2xl font-bold text-eco-forest">3</p>
                </div>
                <CheckCircle className="h-8 w-8 text-eco-forest" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-carbon-medium shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">At Risk</p>
                  <p className="text-2xl font-bold text-carbon-medium">1</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-carbon-medium" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-energy-wind shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                  <p className="text-2xl font-bold text-energy-wind">1</p>
                </div>
                <Clock className="h-8 w-8 text-energy-wind" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Tracking Table */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Regulatory Compliance Status</CardTitle>
            <CardDescription>Track progress on all regulatory requirements and deadlines</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.map((compliance, index) => (
                <div key={index} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full ${
                        compliance.status === 'compliant' ? 'bg-eco-forest' :
                        compliance.status === 'at_risk' ? 'bg-carbon-medium' :
                        compliance.status === 'in_progress' ? 'bg-energy-wind' :
                        'bg-carbon-high'
                      }`}></div>
                      <div>
                        <h3 className="font-semibold text-lg">{compliance.regulation}</h3>
                        <p className="text-sm text-muted-foreground">Deadline: {compliance.deadline}</p>
                      </div>
                    </div>
                    <Badge className={getComplianceColor(compliance.status)}>
                      {compliance.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{compliance.progress}%</span>
                    </div>
                    <Progress value={compliance.progress} className="h-3" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Compliance Timeline */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Upcoming Compliance Deadlines</CardTitle>
            <CardDescription>Important dates and milestones to track</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {complianceData.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()).map((item, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                  <Calendar className="h-6 w-6 text-energy-wind" />
                  <div className="flex-1">
                    <div className="font-semibold">{item.regulation}</div>
                    <div className="text-sm text-muted-foreground">Due: {item.deadline}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{item.progress}%</div>
                    <Badge variant="outline" className={getPriorityColor(
                      new Date(item.deadline).getTime() - Date.now() < 30 * 24 * 60 * 60 * 1000 ? 'high' : 
                      new Date(item.deadline).getTime() - Date.now() < 60 * 24 * 60 * 60 * 1000 ? 'medium' : 'low'
                    )}>
                      {Math.ceil((new Date(item.deadline).getTime() - Date.now()) / (24 * 60 * 60 * 1000))} days
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Compliance Score Chart */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Compliance Progress Overview</CardTitle>
              <CardDescription>Visual breakdown of all compliance requirements</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={complianceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="regulation" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="progress" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Overall Compliance Score</CardTitle>
              <CardDescription>Aggregated compliance rating</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div>
                <div className="text-6xl font-bold text-energy-wind mb-2">B+</div>
                <p className="text-lg text-muted-foreground">Compliance Grade</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Regulatory Coverage</span>
                    <span>89%</span>
                  </div>
                  <Progress value={89} className="h-3" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Documentation</span>
                    <span>94%</span>
                  </div>
                  <Progress value={94} className="h-3" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Reporting Timeliness</span>
                    <span>76%</span>
                  </div>
                  <Progress value={76} className="h-3" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Default fallback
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

export default IndustryDashboard;