import { useState } from "react";
import { Shield, Link2, Upload, MessageSquare, Loader2, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";

type VerificationResult = {
  score: number;
  risk: "safe" | "low" | "medium" | "high" | "critical";
  summary: string;
  flags: string[];
} | null;

export function VerifyPage() {
  const [activeTab, setActiveTab] = useState("text");
  const [textInput, setTextInput] = useState("");
  const [urlInput, setUrlInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<VerificationResult>(null);

  const analyzeScam = (input: string) => {
    setIsAnalyzing(true);
    setResult(null);

    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      const scamKeywords = [
        "urgent", "click here", "winner", "congratulations", "bank details",
        "send money", "processing fee", "whatsapp", "bitcoin", "crypto",
        "guaranteed", "no risk", "act now", "limited time", "nigerian prince",
        "wire transfer", "western union", "password", "pin", "otp",
        "free money", "lottery", "giveaway", "investment opportunity",
      ];

      const flags: string[] = [];
      let score = 100;

      scamKeywords.forEach((keyword) => {
        if (lowerInput.includes(keyword)) {
          flags.push(`Contains suspicious keyword: "${keyword}"`);
          score -= 8;
        }
      });

      if (lowerInput.includes("http") || lowerInput.includes("www.")) {
        if (!lowerInput.includes(".gov.ng") && !lowerInput.includes(".edu.ng")) {
          flags.push("Contains non-government URL");
          score -= 10;
        }
      }

      if (input.length > 500) {
        flags.push("Unusually long message (common in scam scripts)");
        score -= 5;
      }

      const exclamationCount = (input.match(/!/g) || []).length;
      if (exclamationCount > 3) {
        flags.push("Excessive use of exclamation marks (urgency tactic)");
        score -= 5;
      }

      score = Math.max(0, Math.min(100, score));

      let risk: VerificationResult extends null ? never : NonNullable<VerificationResult>["risk"];
      if (score >= 80) risk = "safe";
      else if (score >= 60) risk = "low";
      else if (score >= 40) risk = "medium";
      else if (score >= 20) risk = "high";
      else risk = "critical";

      const summary =
        risk === "safe"
          ? "This content appears to be legitimate. No major red flags detected."
          : risk === "low"
          ? "Minor concerns detected. Proceed with caution."
          : risk === "medium"
          ? "Several warning signs found. Verify through official channels before proceeding."
          : risk === "high"
          ? "High risk of fraud detected. Do not engage or share personal information."
          : "Critical scam indicators found. This is almost certainly fraudulent.";

      if (flags.length === 0) {
        flags.push("No suspicious patterns detected");
        flags.push("Content appears normal");
      }

      setResult({ score, risk, summary, flags });
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleTextSubmit = () => {
    if (textInput.trim()) analyzeScam(textInput);
  };

  const handleUrlSubmit = () => {
    if (urlInput.trim()) analyzeScam(urlInput);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "safe": return "text-green-600 bg-green-50 border-green-200";
      case "low": return "text-blue-600 bg-blue-50 border-blue-200";
      case "medium": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "high": return "text-orange-600 bg-orange-50 border-orange-200";
      case "critical": return "text-red-600 bg-red-50 border-red-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-blue-600";
    if (score >= 40) return "text-yellow-600";
    if (score >= 20) return "text-orange-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Shield className="w-7 h-7 text-primary" />
          AI Verification
        </h1>
        <p className="text-muted-foreground mt-1">
          Analyze messages, websites, or screenshots for scam indicators
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Submit for Analysis</CardTitle>
          <CardDescription>
            Choose a verification method below. Our AI will analyze the content and provide a trust score.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="text" className="flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Text</span>
              </TabsTrigger>
              <TabsTrigger value="url" className="flex items-center gap-1">
                <Link2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Website</span>
              </TabsTrigger>
              <TabsTrigger value="upload" className="flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Screenshot</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="text" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="text-input">Paste suspicious message or text</Label>
                <Textarea
                  id="text-input"
                  placeholder="Paste the suspicious message, email, or job offer here..."
                  className="min-h-[150px]"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                />
              </div>
              <Button onClick={handleTextSubmit} disabled={!textInput.trim() || isAnalyzing} className="w-full">
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Shield className="w-4 h-4 mr-2" />
                    Analyze Text
                  </>
                )}
              </Button>
            </TabsContent>

            <TabsContent value="url" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="url-input">Enter website URL to scan</Label>
                <Input
                  id="url-input"
                  placeholder="https://example-suspicious-site.com"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                />
              </div>
              <Button onClick={handleUrlSubmit} disabled={!urlInput.trim() || isAnalyzing} className="w-full">
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Link2 className="w-4 h-4 mr-2" />
                    Scan Website
                  </>
                )}
              </Button>
            </TabsContent>

            <TabsContent value="upload" className="space-y-4 mt-4">
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
                <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
                <p className="text-sm font-medium">Upload a screenshot</p>
                <p className="text-xs text-muted-foreground mt-1">
                  PNG, JPG up to 5MB. Our AI will analyze the image for scam patterns.
                </p>
                <Button className="mt-4" variant="outline" disabled>
                  <Upload className="w-4 h-4 mr-2" />
                  Choose File
                </Button>
                <Badge variant="secondary" className="mt-3 block mx-auto w-fit text-[10px]">
                  Coming Soon
                </Badge>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Results */}
      {result && (
        <Card className={`border-2 ${getRiskColor(result.risk)}`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                {result.risk === "safe" ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                ) : result.risk === "critical" || result.risk === "high" ? (
                  <XCircle className="w-5 h-5 text-red-600" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                )}
                Verification Result
              </CardTitle>
              <Badge className={getRiskColor(result.risk)}>
                {result.risk.toUpperCase()} RISK
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Trust Score */}
            <div className="text-center py-4">
              <div className={`text-5xl font-bold ${getScoreColor(result.score)}`}>
                {result.score}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Trust Score out of 100</p>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
                <div
                  className={`h-3 rounded-full transition-all ${
                    result.score >= 80
                      ? "bg-green-500"
                      : result.score >= 60
                      ? "bg-blue-500"
                      : result.score >= 40
                      ? "bg-yellow-500"
                      : result.score >= 20
                      ? "bg-orange-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${result.score}%` }}
                />
              </div>
            </div>

            {/* Summary */}
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-sm font-medium">AI Analysis Summary</p>
              <p className="text-sm text-muted-foreground mt-1">{result.summary}</p>
            </div>

            {/* Flags */}
            <div>
              <p className="text-sm font-medium mb-2">Detection Flags:</p>
              <ul className="space-y-1.5">
                {result.flags.map((flag, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
