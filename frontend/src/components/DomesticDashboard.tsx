import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  Zap, 
  Home, 
  Calculator, 
  Lightbulb, 
  DollarSign,
  TrendingDown,
  TrendingUp,
  Leaf,
  Car,
  Flame,
  Droplets,
  Sun,
  Wind,
  Recycle,
  TreePine,
  Award,
  Target
} from "lucide-react";

interface DomesticDashboardProps {
  currentView: string;
}

const DomesticDashboard: React.FC<DomesticDashboardProps> = ({ currentView }) => {
  // Sample data for energy tracking
  const monthlyEnergyData = [
    { month: 'Jan', electricity: 820, gas: 45, water: 12, solar: 120 },
    { month: 'Feb', electricity: 750, gas: 52, water: 11, solar: 140 },
    { month: 'Mar', electricity: 680, gas: 38, water: 13, solar: 180 },
    { month: 'Apr', electricity: 590, gas: 25, water: 14, solar: 220 },
    { month: 'May', electricity: 520, gas: 18, water: 15, solar: 280 },
    { month: 'Jun', electricity: 480, gas: 12, water: 16, solar: 340 },
  ];

  const energyBreakdownData = [
    { name: 'Heating & Cooling', value: 45, color: '#e11d48' },
    { name: 'Water Heating', value: 23, color: '#f59e0b' },
    { name: 'Appliances', value: 18, color: '#3b82f6' },
    { name: 'Lighting', value: 14, color: '#10b981' },
  ];

  const carbonTrendData = [
    { month: 'Jan', emissions: 2.8, target: 2.5, savings: 0.2 },
    { month: 'Feb', emissions: 2.6, target: 2.4, savings: 0.3 },
    { month: 'Mar', emissions: 2.3, target: 2.3, savings: 0.4 },
    { month: 'Apr', emissions: 2.1, target: 2.2, savings: 0.5 },
    { month: 'May', emissions: 1.9, target: 2.1, savings: 0.6 },
    { month: 'Jun', emissions: 1.7, target: 2.0, savings: 0.7 },
  ];

  // Calculator state
  const [calculatorData, setCalculatorData] = useState({
    electricity: '847',
    gas: '45', 
    water: '28',
    carMiles: '1200',
    flights: '2',
    waste: '15'
  });
  const [calculatorResults, setCalculatorResults] = useState<any>(null);

  // Eco tips data with images
  const ecoTips = [
    {
      title: "Smart Thermostat Installation",
      description: "Install a programmable smart thermostat to automatically optimize heating and cooling schedules, reducing energy waste by up to 15%.",
      impact: "Save $180/year",
      co2Reduction: "450 kg CO₂",
      difficulty: "Easy",
      icon: Home,
      image: "https://images.unsplash.com/photo-1552550049-db097c9480d1?w=100&h=100&fit=crop",
      category: "Energy"
    },
    {
      title: "LED Lighting Upgrade",
      description: "Replace all incandescent and CFL bulbs with LED lights. LEDs use 75% less energy and last 25 times longer.",
      impact: "Save $120/year",
      co2Reduction: "380 kg CO₂",
      difficulty: "Easy",
      icon: Lightbulb,
      image: "https://images.unsplash.com/photo-1615354738980-3acd15183198?w=100&h=100&fit=crop",
      category: "Energy"
    },
    {
      title: "Solar Panel Installation",
      description: "Consider installing solar panels to generate clean, renewable energy for your home and reduce grid dependency.",
      impact: "Save $800/year",
      co2Reduction: "2100 kg CO₂",
      difficulty: "Hard",
      icon: Sun,
      image: "https://images.unsplash.com/photo-1620492948575-4a24c67354ac?w=100&h=100&fit=crop",
      category: "Renewable"
    },
    {
      title: "Energy Star Appliances",
      description: "When replacing appliances, choose ENERGY STAR certified models that use 10-50% less energy than standard models.",
      impact: "Save $300/year",
      co2Reduction: "750 kg CO₂",
      difficulty: "Medium",
      icon: Zap,
      image: "https://images.unsplash.com/photo-1661177408925-c4229d256f10?w=100&h=100&fit=crop",
      category: "Appliances"
    },
    {
      title: "Water Conservation System",
      description: "Install low-flow fixtures, fix leaks promptly, and consider a tankless water heater to reduce water heating costs.",
      impact: "Save $90/year",
      co2Reduction: "220 kg CO₂",
      difficulty: "Medium",
      icon: Droplets,
      image: "https://images.unsplash.com/photo-1593069567131-53a0614dde1d?w=100&h=100&fit=crop",
      category: "Water"
    },
    {
      title: "Home Insulation Upgrade",
      description: "Improve wall, attic, and window insulation to maintain comfortable temperatures with less energy consumption.",
      impact: "Save $400/year",
      co2Reduction: "950 kg CO₂",
      difficulty: "Hard",
      icon: Home,
      image: "https://images.unsplash.com/photo-1586789652095-2d9bdc3941ec?w=100&h=100&fit=crop",
      category: "Insulation"
    },
    {
      title: "Electric Vehicle Adoption",
      description: "Consider switching to an electric or hybrid vehicle to significantly reduce transportation emissions.",
      impact: "Save $600/year",
      co2Reduction: "1800 kg CO₂",
      difficulty: "Hard",
      icon: Car,
      image: "https://images.unsplash.com/photo-1661177408561-c9a7475ec8e2?w=100&h=100&fit=crop",
      category: "Transport"
    },
    {
      title: "Composting & Recycling",
      description: "Set up proper waste sorting, composting for organic waste, and maximize recycling to reduce landfill impact.",
      impact: "Save $40/year",
      co2Reduction: "180 kg CO₂",
      difficulty: "Easy",
      icon: Recycle,
      image: "https://images.unsplash.com/photo-1594061964381-507275cf370a?w=100&h=100&fit=crop",
      category: "Waste"
    }
  ];

  // Bills & Costs data
  const billsData = [
    { 
      month: 'January', 
      electricity: 142.50, 
      gas: 89.30, 
      water: 65.20, 
      total: 297.00,
      status: 'paid',
      usage: { electricity: 820, gas: 45, water: 12 },
      comparison: { electricity: -8, gas: +15, water: -3 }
    },
    { 
      month: 'February', 
      electricity: 128.90, 
      gas: 96.40, 
      water: 58.70, 
      total: 284.00,
      status: 'paid',
      usage: { electricity: 750, gas: 52, water: 11 },
      comparison: { electricity: -12, gas: +8, water: -12 }
    },
    { 
      month: 'March', 
      electricity: 115.60, 
      gas: 72.80, 
      water: 63.40, 
      total: 251.80,
      status: 'paid',
      usage: { electricity: 680, gas: 38, water: 13 },
      comparison: { electricity: -15, gas: -18, water: +5 }
    },
    { 
      month: 'April', 
      electricity: 98.20, 
      gas: 48.30, 
      water: 67.90, 
      total: 214.40,
      status: 'paid',
      usage: { electricity: 590, gas: 25, water: 14 },
      comparison: { electricity: -18, gas: -35, water: +8 }
    },
    { 
      month: 'May', 
      electricity: 89.40, 
      gas: 34.50, 
      water: 72.10, 
      total: 196.00,
      status: 'due',
      usage: { electricity: 520, gas: 18, water: 15 },
      comparison: { electricity: -22, gas: -45, water: +12 }
    },
    { 
      month: 'June', 
      electricity: 82.30, 
      gas: 23.80, 
      water: 75.60, 
      total: 181.70,
      status: 'pending',
      usage: { electricity: 480, gas: 12, water: 16 },
      comparison: { electricity: -25, gas: -55, water: +15 }
    }
  ];

  // Calculate carbon footprint
  const calculateCarbonFootprint = () => {
    const electricity = parseFloat(calculatorData.electricity) || 0;
    const gas = parseFloat(calculatorData.gas) || 0;
    const water = parseFloat(calculatorData.water) || 0;
    const carMiles = parseFloat(calculatorData.carMiles) || 0;
    const flights = parseFloat(calculatorData.flights) || 0;
    const waste = parseFloat(calculatorData.waste) || 0;

    // Carbon factors (kg CO2 per unit)
    const factors = {
      electricity: 0.4, // per kWh
      gas: 5.3, // per therm
      water: 0.3, // per gallon
      car: 0.4, // per mile
      flight: 90, // per flight (average)
      waste: 0.5 // per kg
    };

    const results = {
      electricity: electricity * factors.electricity,
      gas: gas * factors.gas,
      water: water * factors.water,
      transport: carMiles * factors.car + flights * factors.flight,
      waste: waste * factors.waste,
    };

    results.total = Object.values(results).reduce((sum, val) => sum + val, 0);
    
    // Calculate grade based on total emissions
    let grade = 'F';
    if (results.total < 500) grade = 'A+';
    else if (results.total < 750) grade = 'A';
    else if (results.total < 1000) grade = 'A-';
    else if (results.total < 1250) grade = 'B+';
    else if (results.total < 1500) grade = 'B';
    else if (results.total < 1750) grade = 'B-';
    else if (results.total < 2000) grade = 'C+';
    else if (results.total < 2500) grade = 'C';
    else if (results.total < 3000) grade = 'D';

    results.grade = grade;
    results.benchmark = 2000; // Average household emissions
    results.percentile = Math.max(0, Math.min(100, ((results.benchmark - results.total) / results.benchmark) * 100));

    setCalculatorResults(results);
  };

  useEffect(() => {
    calculateCarbonFootprint();
  }, [calculatorData]);

  // Dashboard Overview
  if (currentView === "overview") {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">Home Dashboard</h1>
          <Badge variant="outline" className="bg-eco-light text-eco-dark border-eco-forest/20">
            Domestic User
          </Badge>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-energy-solar shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Usage</CardTitle>
              <Zap className="h-4 w-4 text-energy-solar" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-energy-solar">480 kWh</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-eco-forest flex items-center">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  -25% from last month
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
              <div className="text-2xl font-bold text-eco-forest">A-</div>
              <p className="text-xs text-muted-foreground">Excellent performance</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-eco-sage shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Savings</CardTitle>
              <DollarSign className="h-4 w-4 text-eco-sage" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-eco-sage">$58</div>
              <p className="text-xs text-muted-foreground">Compared to average</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-carbon-offset shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">CO₂ Avoided</CardTitle>
              <TreePine className="h-4 w-4 text-carbon-offset" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-carbon-offset">147 kg</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Energy Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart className="h-5 w-5 mr-2 text-energy-wind" />
                Monthly Energy Consumption
              </CardTitle>
              <CardDescription>Your energy usage trends over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyEnergyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="electricity" fill="#f59e0b" name="Electricity (kWh)" />
                  <Bar dataKey="gas" fill="#ef4444" name="Gas (therms)" />
                  <Bar dataKey="solar" fill="#22c55e" name="Solar (kWh)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2 text-carbon-offset" />
                Carbon Emissions Trend
              </CardTitle>
              <CardDescription>Monthly CO₂ emissions vs target goals</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={carbonTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="emissions" stroke="#ef4444" strokeWidth={3} name="Actual Emissions (tons)" />
                  <Line type="monotone" dataKey="target" stroke="#6b7280" strokeDasharray="5 5" name="Target" />
                  <Line type="monotone" dataKey="savings" stroke="#22c55e" name="CO₂ Savings" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Energy Breakdown Pie Chart */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Home className="h-5 w-5 mr-2 text-eco-forest" />
              Energy Usage Breakdown
            </CardTitle>
            <CardDescription>How your household energy is distributed across different categories</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={energyBreakdownData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {energyBreakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              
              <div className="space-y-4">
                {energyBreakdownData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-lg">{item.value}%</span>
                      <p className="text-sm text-muted-foreground">{Math.round(480 * item.value / 100)} kWh</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Energy Tracking View
  if (currentView === "energy") {
    return (
      <div className="p-6 space-y-6">
        <h1 className="text-3xl font-bold text-foreground flex items-center">
          <Zap className="h-8 w-8 mr-3 text-energy-solar" />
          Energy Tracking
        </h1>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Monthly Consumption Trends</CardTitle>
              <CardDescription>Track your energy usage patterns over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={monthlyEnergyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="electricity" stroke="#f59e0b" strokeWidth={3} name="Electricity" />
                  <Line type="monotone" dataKey="gas" stroke="#ef4444" strokeWidth={3} name="Gas" />
                  <Line type="monotone" dataKey="water" stroke="#06b6d4" strokeWidth={3} name="Water" />
                  <Line type="monotone" dataKey="solar" stroke="#22c55e" strokeWidth={3} name="Solar Generated" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Energy Efficiency Score</CardTitle>
              <CardDescription>Your home's energy performance rating</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-6xl font-bold text-eco-forest mb-2">A-</div>
                <p className="text-lg text-muted-foreground">Excellent Performance</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Overall Efficiency</span>
                    <span>87%</span>
                  </div>
                  <Progress value={87} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Renewable Usage</span>
                    <span>42%</span>
                  </div>
                  <Progress value={42} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Conservation Goal</span>
                    <span>73%</span>
                  </div>
                  <Progress value={73} className="h-2" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="text-center p-3 bg-eco-light/20 rounded-lg">
                  <Award className="h-6 w-6 mx-auto mb-2 text-energy-solar" />
                  <div className="text-lg font-bold">Top 15%</div>
                  <div className="text-sm text-muted-foreground">In your area</div>
                </div>
                <div className="text-center p-3 bg-eco-light/20 rounded-lg">
                  <TreePine className="h-6 w-6 mx-auto mb-2 text-eco-forest" />
                  <div className="text-lg font-bold">-28%</div>
                  <div className="text-sm text-muted-foreground">Vs avg home</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Carbon Calculator View
  if (currentView === "calculator") {
    return (
      <div className="p-6 space-y-6">
        <h1 className="text-3xl font-bold text-foreground flex items-center">
          <Calculator className="h-8 w-8 mr-3 text-carbon-offset" />
          Carbon Calculator
        </h1>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Calculate Your Carbon Footprint</CardTitle>
              <CardDescription>Enter your monthly consumption data</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="energy" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="energy">Energy</TabsTrigger>
                  <TabsTrigger value="transport">Transport</TabsTrigger>
                  <TabsTrigger value="waste">Waste</TabsTrigger>
                </TabsList>
                
                <TabsContent value="energy" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="electricity">Electricity (kWh/month)</Label>
                      <Input 
                        id="electricity"
                        value={calculatorData.electricity}
                        onChange={(e) => setCalculatorData({...calculatorData, electricity: e.target.value})}
                        placeholder="847"
                      />
                    </div>
                    <div>
                      <Label htmlFor="gas">Natural Gas (therms/month)</Label>
                      <Input 
                        id="gas"
                        value={calculatorData.gas}
                        onChange={(e) => setCalculatorData({...calculatorData, gas: e.target.value})}
                        placeholder="45"
                      />
                    </div>
                    <div>
                      <Label htmlFor="water">Water (gallons/month)</Label>
                      <Input 
                        id="water"
                        value={calculatorData.water}
                        onChange={(e) => setCalculatorData({...calculatorData, water: e.target.value})}
                        placeholder="28"
                      />
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="transport" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="carMiles">Car Miles (per month)</Label>
                      <Input 
                        id="carMiles"
                        value={calculatorData.carMiles}
                        onChange={(e) => setCalculatorData({...calculatorData, carMiles: e.target.value})}
                        placeholder="1200"
                      />
                    </div>
                    <div>
                      <Label htmlFor="flights">Flights (per year)</Label>
                      <Input 
                        id="flights"
                        value={calculatorData.flights}
                        onChange={(e) => setCalculatorData({...calculatorData, flights: e.target.value})}
                        placeholder="2"
                      />
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="waste" className="space-y-4">
                  <div>
                    <Label htmlFor="waste">Waste (kg/month)</Label>
                    <Input 
                      id="waste"
                      value={calculatorData.waste}
                      onChange={(e) => setCalculatorData({...calculatorData, waste: e.target.value})}
                      placeholder="15"
                    />
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Results */}
          {calculatorResults && (
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Leaf className="h-5 w-5 mr-2 text-eco-forest" />
                  Your Carbon Footprint Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-carbon-offset mb-2">
                    {calculatorResults.total.toFixed(1)} kg
                  </div>
                  <p className="text-lg text-muted-foreground">CO₂ per month</p>
                  <Badge className={`mt-2 text-lg px-4 py-1 ${
                    calculatorResults.grade.includes('A') ? 'bg-eco-forest text-white' :
                    calculatorResults.grade.includes('B') ? 'bg-energy-solar text-white' :
                    calculatorResults.grade.includes('C') ? 'bg-carbon-medium text-white' :
                    'bg-carbon-high text-white'
                  }`}>
                    Grade: {calculatorResults.grade}
                  </Badge>
                </div>

                <div className="space-y-3">
                  {[
                    { key: 'electricity', label: 'Electricity', icon: Zap, color: 'text-energy-solar' },
                    { key: 'gas', label: 'Natural Gas', icon: Flame, color: 'text-carbon-high' },
                    { key: 'water', label: 'Water', icon: Droplets, color: 'text-energy-hydro' },
                    { key: 'transport', label: 'Transportation', icon: Car, color: 'text-carbon-medium' },
                    { key: 'waste', label: 'Waste', icon: Recycle, color: 'text-carbon-neutral' },
                  ].map(item => (
                    <div key={item.key} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center">
                        <item.icon className={`h-4 w-4 mr-2 ${item.color}`} />
                        <span>{item.label}</span>
                      </div>
                      <span className="font-bold">
                        {calculatorResults[item.key].toFixed(1)} kg
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t">
                  <div className="flex justify-between items-center mb-2">
                    <span>Compared to average household:</span>
                    <span className={`font-bold ${calculatorResults.percentile > 0 ? 'text-eco-forest' : 'text-carbon-high'}`}>
                      {calculatorResults.percentile > 0 ? '-' : '+'}{Math.abs(calculatorResults.percentile).toFixed(0)}%
                    </span>
                  </div>
                  <Progress 
                    value={Math.max(0, calculatorResults.percentile)} 
                    className="h-3" 
                  />
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    );
  }

  // Eco Tips View
  if (currentView === "tips") {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground flex items-center">
            <Lightbulb className="h-8 w-8 mr-3 text-energy-solar" />
            Eco Tips
          </h1>
          <Badge className="bg-eco-forest text-white">
            8 Personalized Tips
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ecoTips.map((tip, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img 
                        src={tip.image} 
                        alt={tip.title}
                        className="w-12 h-12 rounded-lg object-cover shadow-md"
                      />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                        <tip.icon className="w-3 h-3 text-eco-forest" />
                      </div>
                    </div>
                    <div>
                      <Badge variant="outline" className={`mb-2 ${
                        tip.difficulty === 'Easy' ? 'border-eco-sage text-eco-sage' :
                        tip.difficulty === 'Medium' ? 'border-energy-solar text-energy-solar' :
                        'border-carbon-high text-carbon-high'
                      }`}>
                        {tip.difficulty}
                      </Badge>
                      <CardTitle className="text-lg group-hover:text-eco-forest transition-colors">
                        {tip.title}
                      </CardTitle>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {tip.description}
                </p>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-eco-light/20 rounded-lg">
                    <DollarSign className="h-4 w-4 mx-auto mb-1 text-eco-sage" />
                    <div className="font-bold text-sm text-eco-sage">{tip.impact}</div>
                  </div>
                  <div className="text-center p-3 bg-carbon-offset/20 rounded-lg">
                    <TreePine className="h-4 w-4 mx-auto mb-1 text-carbon-offset" />
                    <div className="font-bold text-sm text-carbon-offset">{tip.co2Reduction}</div>
                  </div>
                </div>
                
                <Badge className={`w-full justify-center ${
                  tip.category === 'Energy' ? 'bg-energy-solar text-white' :
                  tip.category === 'Renewable' ? 'bg-eco-forest text-white' :
                  tip.category === 'Water' ? 'bg-energy-hydro text-white' :
                  tip.category === 'Transport' ? 'bg-carbon-medium text-white' :
                  tip.category === 'Waste' ? 'bg-carbon-neutral text-white' :
                  'bg-eco-sage text-white'
                }`}>
                  {tip.category}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Bills & Costs View
  if (currentView === "bills") {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground flex items-center">
            <DollarSign className="h-8 w-8 mr-3 text-eco-sage" />
            Bills & Costs
          </h1>
          <div className="flex gap-2">
            <Badge className="bg-eco-sage text-white">
              Total Saved: $346
            </Badge>
            <Badge className="bg-eco-forest text-white">
              6 Months Tracked
            </Badge>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-eco-sage shadow-md">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-eco-sage">$181.70</div>
              <p className="text-sm text-muted-foreground">Current Month</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-energy-solar shadow-md">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-energy-solar">$238.92</div>
              <p className="text-sm text-muted-foreground">6-Month Average</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-eco-forest shadow-md">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-eco-forest">-$57.22</div>
              <p className="text-sm text-muted-foreground">Monthly Savings</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-carbon-offset shadow-md">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-carbon-offset">-24%</div>
              <p className="text-sm text-muted-foreground">Cost Reduction</p>
            </CardContent>
          </Card>
        </div>

        {/* Bills Table */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Monthly Bills Breakdown</CardTitle>
            <CardDescription>Detailed cost analysis with usage comparisons</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-semibold">Month</th>
                    <th className="text-right p-3 font-semibold">Electricity</th>
                    <th className="text-right p-3 font-semibold">Gas</th>
                    <th className="text-right p-3 font-semibold">Water</th>
                    <th className="text-right p-3 font-semibold">Total</th>
                    <th className="text-center p-3 font-semibold">Status</th>
                    <th className="text-center p-3 font-semibold">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {billsData.map((bill, index) => (
                    <tr key={index} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="p-3 font-medium">{bill.month}</td>
                      <td className="text-right p-3">
                        <div className="space-y-1">
                          <div className="font-semibold">${bill.electricity.toFixed(2)}</div>
                          <div className={`text-xs flex items-center justify-end ${
                            bill.comparison.electricity < 0 ? 'text-eco-forest' : 'text-carbon-high'
                          }`}>
                            {bill.comparison.electricity < 0 ? 
                              <TrendingDown className="h-3 w-3 mr-1" /> : 
                              <TrendingUp className="h-3 w-3 mr-1" />
                            }
                            {Math.abs(bill.comparison.electricity)}%
                          </div>
                        </div>
                      </td>
                      <td className="text-right p-3">
                        <div className="space-y-1">
                          <div className="font-semibold">${bill.gas.toFixed(2)}</div>
                          <div className={`text-xs flex items-center justify-end ${
                            bill.comparison.gas < 0 ? 'text-eco-forest' : 'text-carbon-high'
                          }`}>
                            {bill.comparison.gas < 0 ? 
                              <TrendingDown className="h-3 w-3 mr-1" /> : 
                              <TrendingUp className="h-3 w-3 mr-1" />
                            }
                            {Math.abs(bill.comparison.gas)}%
                          </div>
                        </div>
                      </td>
                      <td className="text-right p-3">
                        <div className="space-y-1">
                          <div className="font-semibold">${bill.water.toFixed(2)}</div>
                          <div className={`text-xs flex items-center justify-end ${
                            bill.comparison.water < 0 ? 'text-eco-forest' : 'text-carbon-high'
                          }`}>
                            {bill.comparison.water < 0 ? 
                              <TrendingDown className="h-3 w-3 mr-1" /> : 
                              <TrendingUp className="h-3 w-3 mr-1" />
                            }
                            {Math.abs(bill.comparison.water)}%
                          </div>
                        </div>
                      </td>
                      <td className="text-right p-3">
                        <div className="text-lg font-bold">${bill.total.toFixed(2)}</div>
                      </td>
                      <td className="text-center p-3">
                        <Badge className={
                          bill.status === 'paid' ? 'bg-eco-forest text-white' :
                          bill.status === 'due' ? 'bg-energy-solar text-white' :
                          'bg-carbon-medium text-white'
                        }>
                          {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                        </Badge>
                      </td>
                      <td className="text-center p-3">
                        <div className="text-xs text-muted-foreground">
                          <div>{bill.usage.electricity} kWh</div>
                          <div>{bill.usage.gas} therms</div>
                          <div>{bill.usage.water} gal</div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Cost Savings Chart */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Monthly Cost Trends</CardTitle>
            <CardDescription>Track your bill reductions over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={billsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="electricity" fill="#f59e0b" name="Electricity" />
                <Bar dataKey="gas" fill="#ef4444" name="Gas" />
                <Bar dataKey="water" fill="#06b6d4" name="Water" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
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

export default DomesticDashboard;