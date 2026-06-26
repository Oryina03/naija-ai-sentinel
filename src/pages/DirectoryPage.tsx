import { useState } from "react";
import { Search, Shield, AlertTriangle, CheckCircle2, XCircle, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const directoryData = [
  { id: 1, name: "NNPC Scholarship Programme", type: "scholarship", status: "verified", trustScore: 95, reports: 0 },
  { id: 2, name: "GTBank School of Banking", type: "education", status: "verified", trustScore: 98, reports: 0 },
  { id: 3, name: "QuickCash NG Loan App", type: "loan", status: "scam", trustScore: 8, reports: 234 },
  { id: 4, name: "Flutterwave Careers", type: "job", status: "verified", trustScore: 92, reports: 0 },
  { id: 5, name: "Fake MTN Foundation Grant", type: "grant", status: "scam", trustScore: 5, reports: 189 },
  { id: 6, name: "Dangote Foundation", type: "ngo", status: "verified", trustScore: 97, reports: 0 },
  { id: 7, name: "EasyMoney Loan", type: "loan", status: "scam", trustScore: 12, reports: 567 },
  { id: 8, name: "Lagos State Empowerment", type: "government", status: "verified", trustScore: 88, reports: 2 },
  { id: 9, name: "CryptoNaija Investment", type: "investment", status: "scam", trustScore: 15, reports: 312 },
  { id: 10, name: "Andela Recruitment", type: "recruitment", status: "verified", trustScore: 94, reports: 0 },
  { id: 11, name: "N-Power Programme", type: "government", status: "verified", trustScore: 90, reports: 1 },
  { id: 12, name: "Urgent2k Vendors Network", type: "vendor", status: "scam", trustScore: 10, reports: 445 },
];

export function DirectoryPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "verified" | "scam">("all");

  const filtered = directoryData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Verification Directory</h1>
        <p className="text-muted-foreground mt-1">
          Search our database of verified and flagged organizations
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search organizations, websites, or categories..."
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All
          </Button>
          <Button
            variant={filter === "verified" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("verified")}
            className={filter === "verified" ? "bg-green-600 hover:bg-green-700" : ""}
          >
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
            Verified
          </Button>
          <Button
            variant={filter === "scam" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("scam")}
            className={filter === "scam" ? "bg-red-600 hover:bg-red-700" : ""}
          >
            <XCircle className="w-3.5 h-3.5 mr-1" />
            Scam
          </Button>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-3">
        {filtered.map((item) => (
          <Card key={item.id} className="hover:shadow-sm transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      item.status === "verified"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {item.status === "verified" ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <XCircle className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge variant="secondary" className="text-[10px]">
                        {item.type}
                      </Badge>
                      {item.reports > 0 && (
                        <span className="text-[10px] text-destructive">
                          {item.reports} reports
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-lg font-bold ${
                      item.trustScore >= 70
                        ? "text-green-600"
                        : item.trustScore >= 40
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {item.trustScore}
                  </div>
                  <p className="text-[10px] text-muted-foreground">Trust Score</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No results found for "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
