import { useState } from "react";
import { AlertTriangle, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function ReportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    category: "",
    entityName: "",
    description: "",
    contact: "",
    evidence: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save to localStorage
    const reports = JSON.parse(localStorage.getItem("naijaverify_reports") || "[]");
    reports.push({
      ...formData,
      id: Date.now(),
      date: new Date().toISOString(),
      status: "pending",
    });
    localStorage.setItem("naijaverify_reports", JSON.stringify(reports));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Report Submitted!</h2>
        <p className="text-muted-foreground mb-6">
          Thank you for helping protect other Nigerians. Our team will review your report
          and update the community.
        </p>
        <Button onClick={() => { setSubmitted(false); setFormData({ category: "", entityName: "", description: "", contact: "", evidence: "" }); }}>
          Submit Another Report
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <AlertTriangle className="w-7 h-7 text-destructive" />
          Report a Scam
        </h1>
        <p className="text-muted-foreground mt-1">
          Help protect other Nigerians by reporting suspicious activities
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Scam Report Form</CardTitle>
          <CardDescription>
            Provide as much detail as possible to help our AI and team verify the report.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(val) => setFormData({ ...formData, category: val })}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select scam category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="job">Job Scam</SelectItem>
                  <SelectItem value="scholarship">Scholarship Scam</SelectItem>
                  <SelectItem value="investment">Investment Scam</SelectItem>
                  <SelectItem value="loan">Loan App Scam</SelectItem>
                  <SelectItem value="ngo">Fake NGO</SelectItem>
                  <SelectItem value="vendor">Online Vendor Scam</SelectItem>
                  <SelectItem value="government">Government Programme Scam</SelectItem>
                  <SelectItem value="recruitment">Recruitment Agency Scam</SelectItem>
                  <SelectItem value="website">Suspicious Website</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="entity">Entity Name / URL *</Label>
              <Input
                id="entity"
                placeholder="e.g., QuickCash Loan, fakejob@scam.com, www.suspicious-site.ng"
                value={formData.entityName}
                onChange={(e) => setFormData({ ...formData, entityName: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe what happened. Include details like how you were contacted, what was promised, and what was requested."
                className="min-h-[120px]"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact">Contact Information (Optional)</Label>
              <Input
                id="contact"
                placeholder="Phone number, email, or WhatsApp of the scammer"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="evidence">Evidence URL (Optional)</Label>
              <Input
                id="evidence"
                placeholder="Link to screenshot, social media post, or website"
                value={formData.evidence}
                onChange={(e) => setFormData({ ...formData, evidence: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full" size="lg">
              <Send className="w-4 h-4 mr-2" />
              Submit Report
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
