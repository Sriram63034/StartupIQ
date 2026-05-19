"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Bookmark, History, Settings, LogOut, TrendingUp } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-card border-r flex flex-col hidden md:flex sticky top-0 h-screen">
        <div className="p-6 border-b">
          <Link href="/" className="font-bold text-2xl tracking-tighter text-primary">StartupIQ</Link>
        </div>
        <div className="p-4 flex-grow space-y-2">
          <Button variant="secondary" className="w-full justify-start"><LayoutDashboard className="w-5 h-5 mr-3" /> Overview</Button>
          <Button variant="ghost" className="w-full justify-start"><Bookmark className="w-5 h-5 mr-3" /> Saved Businesses</Button>
          <Button variant="ghost" className="w-full justify-start"><History className="w-5 h-5 mr-3" /> ML Predictions</Button>
          <Button variant="ghost" className="w-full justify-start"><Settings className="w-5 h-5 mr-3" /> Settings</Button>
        </div>
        <div className="p-4 border-t">
          <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50" onClick={handleLogout}>
            <LogOut className="w-5 h-5 mr-3" /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back, John! 👋</h1>
            <p className="text-muted-foreground mt-1">Here's what's happening with your startups today.</p>
          </div>
          <Link href="/recommend">
            <Button>New Recommendation</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Saved Businesses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Predictions Made</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">5</div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">3</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle>Recent Predictions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "Cloud Kitchen", cost: "$85,000", date: "Today" },
                { name: "EV Charging", cost: "$120,000", date: "Yesterday" },
                { name: "AI Agency", cost: "$15,000", date: "2 days ago" },
              ].map((p, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
                  <div>
                    <h4 className="font-bold">{p.name}</h4>
                    <p className="text-sm text-muted-foreground">{p.date}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary">{p.cost}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl bg-gradient-to-br from-card to-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center"><TrendingUp className="w-5 h-5 mr-2 text-primary" /> Trending in your area</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Link href="/business/1" className="block p-4 bg-card hover:bg-muted transition-colors rounded-lg border shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="font-bold">Organic Farming</span>
                    <span className="text-green-600 text-sm font-medium">+22% Search Volume</span>
                  </div>
                </Link>
                <Link href="/business/2" className="block p-4 bg-card hover:bg-muted transition-colors rounded-lg border shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="font-bold">Solar Panel Installation</span>
                    <span className="text-green-600 text-sm font-medium">+18% Search Volume</span>
                  </div>
                </Link>
                <Link href="/business/3" className="block p-4 bg-card hover:bg-muted transition-colors rounded-lg border shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="font-bold">Pet Sitting</span>
                    <span className="text-green-600 text-sm font-medium">+12% Search Volume</span>
                  </div>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
