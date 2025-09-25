import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  Factory, 
  Settings, 
  Users,
  ArrowRight,
  Leaf,
  Zap,
  BarChart3,
  Shield,
  TreePine,
  Wind,
  Recycle
} from "lucide-react";

interface HomePageProps {
  onNavigate: (role: "domestic" | "company" | "admin") => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  // Main background image - forest aerial view
  const mainBackgroundUrl = "https://images.unsplash.com/photo-1661177408925-c4229d256f10";
  
  // Additional eco-themed images for dashboard previews
  const ecoImages = {
    domestic: "https://images.unsplash.com/photo-1552550049-db097c9480d1", // leaf macro
    industry: "https://images.unsplash.com/photo-1620492948575-4a24c67354ac", // wind turbine
    admin: "https://images.unsplash.com/photo-1593069567131-53a0614dde1d", // dense forest
  };

  const dashboardOptions = [
    {
      id: "domestic" as const,
      title: "Domestic User",
      description: "Track your household energy consumption, carbon footprint, and get personalized eco-friendly recommendations.",
      icon: Home,
      backgroundImage: ecoImages.domestic,
      features: ["Energy Tracking", "Carbon Calculator", "Eco Tips", "Bills & Costs"],
      color: "from-eco-mint to-eco-sage",
      badgeColor: "bg-eco-light text-eco-dark",
      iconColor: "text-eco-forest",
      buttonColor: "bg-eco-forest hover:bg-eco-dark text-white",
      stats: "Save up to $500/year"
    },
    {
      id: "company" as const,
      title: "Industry User", 
      description: "Monitor industrial carbon emissions, manage compliance reports, and optimize your facility's environmental performance.",
      icon: Factory,
      backgroundImage: ecoImages.industry,
      features: ["Analytics & Reports", "Validation Queue", "Auditor Dashboard", "Compliance Analysis"],
      color: "from-energy-wind to-energy-hydro",
      badgeColor: "bg-energy-wind text-white",
      iconColor: "text-energy-hydro",
      buttonColor: "bg-energy-hydro hover:bg-energy-wind text-white",
      stats: "Reduce emissions by 40%"
    },
    {
      id: "admin" as const,
      title: "Administrator",
      description: "Manage platform operations, user access, system analytics, and oversee carbon measurement validation processes.",
      icon: Settings,
      backgroundImage: ecoImages.admin,
      features: ["User Management", "Admin Overview", "System Analytics", "Platform Settings"],
      color: "from-carbon-offset to-carbon-neutral",
      badgeColor: "bg-carbon-offset text-white",
      iconColor: "text-carbon-neutral",
      buttonColor: "bg-carbon-neutral hover:bg-carbon-offset text-white",
      stats: "Manage 1000+ users"
    }
  ];

  const floatingIcons = [
    { Icon: Leaf, color: "text-eco-forest", position: "top-20 left-20" },
    { Icon: Wind, color: "text-energy-wind", position: "top-32 right-32" },
    { Icon: Recycle, color: "text-eco-sage", position: "bottom-32 left-32" },
    { Icon: TreePine, color: "text-eco-dark", position: "bottom-20 right-20" },
    { Icon: Zap, color: "text-energy-solar", position: "top-48 left-1/2" },
    { Icon: BarChart3, color: "text-carbon-offset", position: "bottom-48 right-1/2" },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-eco-light">
      {/* Main Background Image with Overlay */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${mainBackgroundUrl}?w=1920&h=1080&fit=crop&auto=compress&cs=tinysrgb')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-eco-dark/40 via-eco-forest/30 to-eco-sage/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
      </div>

      {/* Floating Animated Icons */}
      {floatingIcons.map((item, index) => (
        <div 
          key={index}
          className={`absolute ${item.position} opacity-20 animate-pulse hidden lg:block`}
          style={{ animationDelay: `${index * 0.5}s` }}
        >
          <item.Icon className={`w-12 h-12 ${item.color}`} />
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header Section */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full">
            {/* Welcome Section */}
            <div className="text-center mb-16">
              <Badge className="mb-6 bg-eco-forest/90 text-eco-light border-eco-mint/50 backdrop-blur-sm">
                <Leaf className="w-4 h-4 mr-2" />
                Carbon Platform Dashboard
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Welcome to
                <br />
                <span className="bg-gradient-to-r from-eco-mint via-energy-solar to-eco-sage bg-clip-text text-transparent">
                  Carbon Platform
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-eco-light/90 mb-8 max-w-4xl mx-auto leading-relaxed">
                Your comprehensive solution for carbon measurement, environmental compliance, and sustainability management.
                Choose your dashboard to get started.
              </p>

              {/* Quick Stats */}
              <div className="flex justify-center items-center gap-8 mb-12 flex-wrap">
                <div className="text-center">
                  <div className="text-2xl font-bold text-energy-solar">1000+</div>
                  <div className="text-sm text-eco-light/80">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-eco-mint">50M+</div>
                  <div className="text-sm text-eco-light/80">Data Points</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-energy-wind">99.9%</div>
                  <div className="text-sm text-eco-light/80">Accuracy</div>
                </div>
              </div>
            </div>

            {/* Dashboard Navigation Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {dashboardOptions.map((dashboard, index) => (
                <Card 
                  key={dashboard.id}
                  className="relative overflow-hidden border-2 border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl group cursor-pointer backdrop-blur-sm bg-white/10"
                  onClick={() => onNavigate(dashboard.id)}
                  style={{
                    animationDelay: `${index * 0.2}s`,
                  }}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <div 
                      className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 group-hover:opacity-40 transition-opacity"
                      style={{
                        backgroundImage: `url('${dashboard.backgroundImage}?w=400&h=300&fit=crop&auto=compress&cs=tinysrgb')`
                      }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${dashboard.color} opacity-80 group-hover:opacity-90 transition-opacity`} />
                  </div>

                  <CardContent className="relative z-10 p-8 h-full flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-16 h-16 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform bg-white/20 backdrop-blur-sm`}>
                        <dashboard.icon className={`w-8 h-8 ${dashboard.iconColor}`} />
                      </div>
                      <Badge className={`${dashboard.badgeColor} shadow-md`}>
                        {dashboard.stats}
                      </Badge>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-eco-light transition-colors">
                      {dashboard.title}
                    </h3>
                    
                    <p className="text-white/90 mb-6 leading-relaxed flex-1">
                      {dashboard.description}
                    </p>

                    {/* Features */}
                    <div className="mb-6">
                      <p className="text-sm font-semibold text-white/80 mb-3">Key Features:</p>
                      <div className="grid grid-cols-2 gap-2">
                        {dashboard.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center text-sm text-white/90">
                            <div className="w-2 h-2 bg-eco-mint rounded-full mr-2" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button 
                      className={`w-full ${dashboard.buttonColor} shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105`}
                      size="lg"
                    >
                      Access Dashboard
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 py-8 text-center">
          <div className="flex justify-center items-center gap-4 flex-wrap text-eco-light/80">
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-1" />
              Secure & Compliant
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              Multi-Role Access
            </div>
            <div className="flex items-center">
              <BarChart3 className="w-4 h-4 mr-1" />
              Real-time Analytics
            </div>
          </div>
          <p className="mt-4 text-sm text-eco-light/60">
            © 2025 Carbon Platform. Empowering sustainable decisions through data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;