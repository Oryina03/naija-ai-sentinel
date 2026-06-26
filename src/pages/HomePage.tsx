import { Shield, AlertTriangle, Search, TrendingUp, CheckCircle2, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const recentAlerts = [
  {
    id: 1,
    title: "Fake NNPC Scholarship Scam",
    type: "scholarship",
    severity: "high",
    date: "2 hours ago",
    description: "Fraudulent scholarship application requesting payment via WhatsApp",
  },
  {
    id: 2,
    title: "Suspicious Loan App - QuickCash NG",
    type: "loan",
    severity: "high",
    date: "5 hours ago",
    description: "Unregistered loan app harvesting personal data and contacts",
  },
  {
    id: 3,
    title: "Fake Job Offer - TechCorp Lagos",
    type: "job",
    severity: "medium",
    date: "1 day ago",
    description: "Recruitment scam asking for processing fees before interview",
  },
  {
    id: 4,
    title: "Unverified NGO - Hope Foundation",
    type: "ngo",
    severity: "medium",
    date: "2 days ago",
    description: "Organization not registered with CAC, collecting donations online",
  },
];

const quickActions = [
  { to: "/verify", icon: Shield, label: "Verify Now", color: "text-primary bg-primary/10" },
  { to: "/report", icon: AlertTriangle, label: "Report Scam", color: "text-destructive bg-destructive/10" },
  { to: "/directory", icon: Search, label: "Search Directory", color: "text-accent bg-accent/10" },
];

export function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-6 sm:p-10 text-white">
        <div className="relative z-10">
          <Badge className="mb-3 bg-white/20 text-white border-white/30">
            🇳🇬 Protecting Nigerians from Fraud
          </Badge>
          <h1 className="text-2xl sm:text-4xl font-bold mb-3">
            Verify Before You Trust
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-xl mb-6">
            AI-powered scam detection platform that helps you verify jobs, scholarships,
            grants, investments, NGOs, loan apps, and more before becoming a victim of fraud.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="secondary" size="lg">
              <Link to="/verify">
                <Shield className="w-4 h-4 mr-2" />
                Start Verification
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <Link to="/report">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Report a Scam
              </Link>
            </Button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-white/5 rounded-full translate-y-1/2" />
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <Link key={action.to} to={action.to}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${action.color}`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">{action.label}</p>
                    <p className="text-xs text-muted-foreground">
                      {action.to === "/verify"
                        ? "AI-powered analysis"
                        : action.to === "/report"
                        ? "Help protect others"
                        : "Search verified entities"}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">12,847</p>
            <p className="text-xs text-muted-foreground">Scams Detected</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-accent">3,291</p>
            <p className="text-xs text-muted-foreground">Verified Entities</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-warning">856</p>
            <p className="text-xs text-muted-foreground">Active Reports</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">45,000+</p>
            <p className="text-xs text-muted-foreground">Users Protected</p>
          </CardContent>
        </Card>
      </section>

      {/* Recent Scam Alerts */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Scam Alerts</h2>
          <Link
            to="/directory"
            className="text-sm text-primary hover:underline font-medium"
          >
            View All
          </Link>
        </div>
        <div className="space-y-3">
          {recentAlerts.map((alert) => (
            <Card key={alert.id} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        alert.severity === "high"
                          ? "bg-destructive/10 text-destructive"
                          : "bg-warning/10 text-warning"
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">{alert.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {alert.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-[10px]">
                          {alert.type}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground">
                          {alert.date}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
