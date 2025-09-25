import DomesticDashboard from "@/components/DomesticDashboard";
import IndustryDashboard from "@/components/IndustryDashboard";
import AdminDashboard from "@/components/AdminDashboard";
import { Card, CardContent } from "@/components/ui/card";

interface DashboardContentProps {
  userRole: "company" | "auditor" | "admin" | "domestic";
  currentView: string;
}

export function DashboardContent({ userRole, currentView }: DashboardContentProps) {
  // Route to appropriate dashboard based on user role
  switch (userRole) {
    case "company":
      return <IndustryDashboard currentView={currentView} />;
    case "auditor":
      return <IndustryDashboard currentView={currentView} />;
    case "admin":
      return <AdminDashboard currentView={currentView} />;
    case "domestic":
      return <DomesticDashboard currentView={currentView} />;
    default:
      return (
        <div className="p-6">
          <Card className="bg-gradient-card border-0 shadow-card">
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">Please select a valid user role.</p>
            </CardContent>
          </Card>
        </div>
      );
  }
}