"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, DollarSign, Activity } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const dummyData = [
  { name: 'Jan', demand: 4000, profit: 2400 },
  { name: 'Feb', demand: 3000, profit: 1398 },
  { name: 'Mar', demand: 2000, profit: 9800 },
  { name: 'Apr', demand: 2780, profit: 3908 },
  { name: 'May', demand: 1890, profit: 4800 },
  { name: 'Jun', demand: 2390, profit: 3800 },
  { name: 'Jul', demand: 3490, profit: 4300 },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="w-full border-b backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-2xl tracking-tighter text-primary">StartupIQ</div>
          <div className="space-x-4">
            <Link href="/recommend">
              <Button variant="ghost">AI Recommend</Button>
            </Link>
            <Link href="/compare">
              <Button variant="ghost">Compare</Button>
            </Link>
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-background to-muted py-24 sm:py-32">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="container relative mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-8"
              >
                Find the Best Business to Start <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">Using AI</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-xl text-muted-foreground mb-10"
              >
                Explore trending businesses, analyze market demand, estimate startup costs using machine learning, and get a step-by-step roadmap to launch.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link href="#businesses">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all">
                    Explore Businesses <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/recommend">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-6 rounded-full backdrop-blur-sm">
                    Predict Startup Cost
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trending Businesses Section */}
        <section id="businesses" className="py-24 container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Trending Businesses</h2>
            <Link href="/compare">
              <Button variant="ghost" className="text-primary hover:text-primary/80">View all trends <ArrowRight className="ml-2 w-4 h-4" /></Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Dummy Business Card 1 */}
            <Link href="/business/1">
              <Card className="group overflow-hidden cursor-pointer hover:shadow-2xl transition-all border-0 bg-gradient-to-b from-card to-muted/50">
                <div className="h-48 bg-blue-100 dark:bg-blue-900/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all"></div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">Cloud Kitchen</h3>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1"/> +15% Growth
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-muted-foreground">
                      <DollarSign className="w-5 h-5 mr-2 text-primary" />
                      <span>Est. Inv: $50k - $150k</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Activity className="w-5 h-5 mr-2 text-primary" />
                      <span>Demand Score: 92/100</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Dummy Business Card 2 */}
            <Link href="/business/2">
              <Card className="group overflow-hidden cursor-pointer hover:shadow-2xl transition-all border-0 bg-gradient-to-b from-card to-muted/50">
                <div className="h-48 bg-green-100 dark:bg-green-900/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all"></div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">EV Charging</h3>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1"/> +25% Growth
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-muted-foreground">
                      <DollarSign className="w-5 h-5 mr-2 text-primary" />
                      <span>Est. Inv: $80k - $200k</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Activity className="w-5 h-5 mr-2 text-primary" />
                      <span>Demand Score: 88/100</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Dummy Business Card 3 */}
            <Link href="/business/3">
              <Card className="group overflow-hidden cursor-pointer hover:shadow-2xl transition-all border-0 bg-gradient-to-b from-card to-muted/50">
                <div className="h-48 bg-purple-100 dark:bg-purple-900/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all"></div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">AI Agency</h3>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1"/> +45% Growth
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-muted-foreground">
                      <DollarSign className="w-5 h-5 mr-2 text-primary" />
                      <span>Est. Inv: $10k - $50k</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Activity className="w-5 h-5 mr-2 text-primary" />
                      <span>Demand Score: 95/100</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* Analytics Section */}
        <section className="bg-muted/50 py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tight mb-8 text-center">Market Demand Trends</h2>
              <Card className="p-6 border-0 shadow-lg bg-card/50 backdrop-blur">
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dummyData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="name" stroke="#888888" />
                      <YAxis stroke="#888888" />
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Line type="monotone" dataKey="demand" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-muted/20">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2026 StartupIQ. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
