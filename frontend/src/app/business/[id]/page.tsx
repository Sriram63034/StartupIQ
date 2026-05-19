"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowLeft, CheckCircle2, TrendingUp, DollarSign, Activity, AlertCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const dummyData = [
  { month: 'Jan', profit: 1200 },
  { month: 'Feb', profit: 2100 },
  { month: 'Mar', profit: 3400 },
  { month: 'Apr', profit: 4500 },
  { month: 'May', profit: 6200 },
  { month: 'Jun', profit: 8000 },
];

export default function BusinessDetail() {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setPrediction({
        cost: "$85,000",
        expenses: "$12,000",
        revenue: "$28,000",
        breakEven: "14 Months",
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <nav className="w-full border-b bg-background sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-2xl tracking-tighter text-primary">StartupIQ</Link>
        </div>
      </nav>

      <main className="flex-grow container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Overview & Guide */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-0 shadow-lg overflow-hidden bg-card/50 backdrop-blur">
              <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600 relative flex items-center p-8">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="relative z-10 text-white">
                    <h1 className="text-4xl font-bold mb-2">Cloud Kitchen</h1>
                    <p className="text-blue-100 text-lg">High-growth delivery-only restaurant model</p>
                  </div>
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Business Overview</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  A cloud kitchen is a delivery-only food business that accepts orders online without offering a dine-in facility. 
                  With the rise of food delivery apps, cloud kitchens represent a low-overhead, highly scalable business model. 
                  Market potential is immense, especially in dense urban areas where delivery demand is surging.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  <div className="bg-muted p-4 rounded-xl">
                    <div className="text-sm text-muted-foreground mb-1">Growth</div>
                    <div className="font-bold text-xl text-green-600">+15% YoY</div>
                  </div>
                  <div className="bg-muted p-4 rounded-xl">
                    <div className="text-sm text-muted-foreground mb-1">Risk</div>
                    <div className="font-bold text-xl text-yellow-600">Medium</div>
                  </div>
                  <div className="bg-muted p-4 rounded-xl">
                    <div className="text-sm text-muted-foreground mb-1">Margin</div>
                    <div className="font-bold text-xl text-blue-600">20-30%</div>
                  </div>
                  <div className="bg-muted p-4 rounded-xl">
                    <div className="text-sm text-muted-foreground mb-1">Demand</div>
                    <div className="font-bold text-xl text-purple-600">Very High</div>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-4 mt-8">Step-by-Step Business Guide</h3>
                <div className="space-y-4">
                  {[
                    "Register your business entity and obtain an FSSAI/Food License.",
                    "Find a 300-500 sq ft commercial space (lower rent preferred).",
                    "Purchase commercial kitchen equipment (stoves, fryers, exhaust, fridge).",
                    "Onboard with delivery partners (UberEats, DoorDash, Swiggy, Zomato).",
                    "Hire 2 cooks and 1 helper.",
                    "Invest heavily in digital marketing and food photography."
                  ].map((step, i) => (
                    <div key={i} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{step}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle>Profitability Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dummyData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="month" stroke="#888888" />
                      <YAxis stroke="#888888" />
                      <Tooltip contentStyle={{ borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: AI Predictor */}
          <div className="space-y-8">
            <Card className="border-0 shadow-2xl bg-gradient-to-b from-card to-muted sticky top-24">
              <CardHeader className="pb-4 border-b">
                <CardTitle className="flex items-center text-2xl">
                  <AlertCircle className="w-6 h-6 mr-2 text-primary" />
                  AI Cost Predictor
                </CardTitle>
                <CardDescription>Get personalized ML estimates</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form onSubmit={handlePredict} className="space-y-4">
                  <div className="space-y-2">
                    <Label>City Level</Label>
                    <select className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                      <option>Tier 1 (Metro)</option>
                      <option>Tier 2 (Urban)</option>
                      <option>Tier 3 (Semi-urban)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Space Size (sq ft)</Label>
                    <Input type="number" placeholder="500" required className="bg-background/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Employee Count</Label>
                    <Input type="number" placeholder="4" required className="bg-background/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Initial Marketing Budget ($)</Label>
                    <Input type="number" placeholder="2000" required className="bg-background/50" />
                  </div>
                  <Button type="submit" className="w-full mt-4" disabled={loading} size="lg">
                    {loading ? "Analyzing Models..." : "Predict Startup Cost"}
                  </Button>
                </form>

                {prediction && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-8 pt-6 border-t"
                  >
                    <h4 className="font-bold mb-4 text-center">Prediction Results</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center bg-primary/10 p-3 rounded-lg">
                        <span className="text-sm font-medium">Estimated Cost</span>
                        <span className="font-bold text-primary">{prediction.cost}</span>
                      </div>
                      <div className="flex justify-between items-center bg-red-500/10 p-3 rounded-lg">
                        <span className="text-sm font-medium text-red-700 dark:text-red-400">Monthly Expense</span>
                        <span className="font-bold text-red-700 dark:text-red-400">{prediction.expenses}</span>
                      </div>
                      <div className="flex justify-between items-center bg-green-500/10 p-3 rounded-lg">
                        <span className="text-sm font-medium text-green-700 dark:text-green-400">Est. Revenue/Mo</span>
                        <span className="font-bold text-green-700 dark:text-green-400">{prediction.revenue}</span>
                      </div>
                      <div className="flex justify-between items-center bg-muted p-3 rounded-lg">
                        <span className="text-sm font-medium">Break-even</span>
                        <span className="font-bold">{prediction.breakEven}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
