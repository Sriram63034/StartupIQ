"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Sparkles, Target, Activity } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AIRecommend() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const handleRecommend = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setResults([
        { name: "Organic Delivery", match: 98, cost: "$15k", risk: "Low" },
        { name: "SaaS CRM Tool", match: 92, cost: "$5k", risk: "High" },
        { name: "Digital Marketing", match: 85, cost: "$2k", risk: "Low" },
      ]);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      <nav className="w-full border-b bg-background sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-2xl tracking-tighter text-primary">StartupIQ</Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back Home
        </Link>

        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 flex items-center justify-center">
              <Sparkles className="w-8 h-8 mr-3 text-primary" /> AI Business Matchmaker
            </h1>
            <p className="text-lg text-muted-foreground">Input your profile and let our ML model find the perfect business for you.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-xl bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Your Profile</CardTitle>
                <CardDescription>Tell us about your resources and skills</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRecommend} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Maximum Budget ($)</Label>
                    <Input type="number" placeholder="50000" required className="bg-background/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Top Skills (comma separated)</Label>
                    <Input type="text" placeholder="Coding, Marketing, Sales" required className="bg-background/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Interests / Industries</Label>
                    <Input type="text" placeholder="Tech, Food, Real Estate" required className="bg-background/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Risk Tolerance</Label>
                    <select className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                      <option>Low Risk, Steady Returns</option>
                      <option>Medium Risk, Balanced</option>
                      <option>High Risk, High Reward</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Time Commitment</Label>
                    <select className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                      <option>Part-time (&lt; 20 hrs/week)</option>
                      <option>Full-time (40+ hrs/week)</option>
                    </select>
                  </div>
                  <Button type="submit" className="w-full mt-6" size="lg" disabled={loading}>
                    {loading ? "Running ML Models..." : "Find My Perfect Business"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Top Recommendations</h2>
              {results.length === 0 && !loading && (
                <div className="h-64 flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
                  Fill the form to see AI recommendations here.
                </div>
              )}
              {loading && (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="h-24 p-6"></CardContent>
                    </Card>
                  ))}
                </div>
              )}
              {!loading && results.map((res, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                >
                  <Card className="hover:shadow-lg transition-all border-l-4 border-l-primary cursor-pointer relative overflow-hidden">
                    <div className="absolute right-0 top-0 bottom-0 w-24 bg-primary/10 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold text-primary">{res.match}%</span>
                      <span className="text-xs font-medium text-primary uppercase">Match</span>
                    </div>
                    <CardContent className="p-6 pr-28">
                      <h3 className="text-xl font-bold mb-2">{res.name}</h3>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center"><Target className="w-4 h-4 mr-1"/> Est Cost: {res.cost}</span>
                        <span className="flex items-center"><Activity className="w-4 h-4 mr-1"/> Risk: {res.risk}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
