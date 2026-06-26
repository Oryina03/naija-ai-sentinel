import { LayoutDashboard, AlertTriangle, CheckCircle2, XCircle, Users, FileText, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const pendingReports = [
  { id: 1, entity: "Fake Scholarship - ABU Zaria", category: "scholarship", date: "2024-01-15", reports: 12, status: "pending" },
  { id: 2, entity: "MegaInvest Nigeria", category: "investment", date: "2024-01-14", reports: 45, status: "pending" },
  { id: 3, entity: "QuickLoan Pro App", category: "loan", date: "2024-01-14", reports: 78, status: "pending" },
  { id: 4, entity: "NigerJobs Recruitment", category: "job", date: "2024-01-13", reports: 23, status: "reviewing" },
  { id: 5, entity: "CharityFirst NGO", category: "ngo", date: "2024-01-13", reports: 8, status: "pending" },
];

export function AdminPage() {
  const storedReports = JSON.parse(localStorage.getItem("naijaverify_reports") || "[]");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <LayoutDashboard className="w-7 h-7 text-primary" />
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage reports, verify entities, and monitor platform activity
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground">Total Reports</span>
            </div>
            <p className="text-2xl font-bold mt-1">{storedReports.length + 166}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              <span className="text-xs text-muted-foreground">Pending Review</span>
            </div>
            <p className="text-2xl font-bold mt-1">{pendingReports.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <XCircle className="w-4 h-4 text-destructive" />
              <span className="text-xs text-muted-foreground">Confirmed Scams</span>
            </div>
            <p className="text-2xl font-bold mt-1">1,247</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-accent" />
              <span className="text-xs text-muted-foreground">Users</span>
            </div>
            <p className="text-2xl font-bold mt-1">45,231</p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Pending Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {pendingReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-warning/10 text-warning">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{report.entity}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge variant="secondary" className="text-[10px]">
                        {report.category}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">
                        {report.reports} reports • {report.date}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="text-green-600 border-green-200 hover:bg-green-50">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                    Verify
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                    <XCircle className="w-3.5 h-3.5 mr-1" />
                    Flag
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* User Reports from localStorage */}
      {storedReports.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent User Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {storedReports.slice(-5).reverse().map((report: any) => (
                <div
                  key={report.id}
                  className="p-3 rounded-lg border border-border"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{report.entityName}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{report.description}</p>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">
                      {report.category}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
