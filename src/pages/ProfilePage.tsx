import { User, Shield, Bell, Settings, LogOut, ChevronRight, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  { icon: Shield, label: "My Verifications", count: 23 },
  { icon: Bell, label: "Notifications", count: 5 },
  { icon: Award, label: "Premium Plan", badge: "Upgrade" },
  { icon: Settings, label: "Settings" },
];

export function ProfilePage() {
  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <User className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-xl font-bold">Demo User</h2>
          <p className="text-sm text-muted-foreground">demo@naijaverify.ng</p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <Badge className="bg-accent/10 text-accent border-accent/20">
              <Shield className="w-3 h-3 mr-1" />
              Verified User
            </Badge>
            <Badge variant="secondary">Level 3</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-3 text-center">
            <p className="text-lg font-bold text-primary">23</p>
            <p className="text-[10px] text-muted-foreground">Verifications</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <p className="text-lg font-bold text-destructive">7</p>
            <p className="text-[10px] text-muted-foreground">Reports</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <p className="text-lg font-bold text-accent">156</p>
            <p className="text-[10px] text-muted-foreground">Trust Points</p>
          </CardContent>
        </Card>
      </div>

      {/* Menu Items */}
      <Card>
        <CardContent className="p-0 divide-y divide-border">
          {menuItems.map((item, i) => (
            <button
              key={i}
              className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-sm">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {"count" in item && item.count && (
                  <Badge variant="secondary" className="text-[10px]">
                    {item.count}
                  </Badge>
                )}
                {"badge" in item && item.badge && (
                  <Badge className="bg-accent text-white text-[10px]">
                    {item.badge}
                  </Badge>
                )}
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Logout */}
      <Button variant="outline" className="w-full text-destructive hover:text-destructive hover:bg-destructive/10">
        <LogOut className="w-4 h-4 mr-2" />
        Sign Out
      </Button>

      {/* About */}
      <div className="text-center pt-4">
        <p className="text-xs text-muted-foreground">
          NaijaVerify v1.0.0 • 3MTT Capstone Project
        </p>
        <p className="text-[10px] text-muted-foreground mt-1">
          AI-Powered Scam Detection & Verification Platform
        </p>
      </div>
    </div>
  );
}
