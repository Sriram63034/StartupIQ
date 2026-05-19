"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, X, Plus } from "lucide-react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';

const comparisonData = [
  { name: 'Initial Cost', "Cloud Kitchen": 50000, "EV Charging": 120000, "AI Agency": 15000 },
  { name: 'Monthly OpEx', "Cloud Kitchen": 12000, "EV Charging": 5000, "AI Agency": 2000 },
  { name: 'Expected Rev', "Cloud Kitchen": 25000, "EV Charging": 15000, "AI Agency": 10000 },
];

export default function Compare() {
  return (
    <div className="min-h-screen bg-muted/10 pb-20">
      <nav className="w-full border-b bg-background sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-2xl tracking-tighter text-primary">StartupIQ</Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back Home
        </Link>

        <h1 className="text-4xl font-bold tracking-tight mb-8">Compare Businesses</h1>

        <div className="bg-card rounded-2xl shadow-xl overflow-hidden border">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-muted/50 border-b">
                  <th className="p-6 w-1/4 font-semibold text-muted-foreground">Features</th>
                  <th className="p-6 w-1/4 border-l bg-card text-center">
                    <div className="font-bold text-xl mb-2">Cloud Kitchen</div>
                    <Button variant="outline" size="sm" className="w-full text-xs">Remove</Button>
                  </th>
                  <th className="p-6 w-1/4 border-l bg-card text-center">
                    <div className="font-bold text-xl mb-2">EV Charging</div>
                    <Button variant="outline" size="sm" className="w-full text-xs">Remove</Button>
                  </th>
                  <th className="p-6 w-1/4 border-l bg-card text-center">
                    <div className="font-bold text-xl mb-2">AI Agency</div>
                    <Button variant="outline" size="sm" className="w-full text-xs">Remove</Button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="p-6 font-medium text-muted-foreground">Startup Cost</td>
                  <td className="p-6 border-l text-center font-bold text-lg text-primary">$50k - $150k</td>
                  <td className="p-6 border-l text-center font-bold text-lg text-primary">$80k - $200k</td>
                  <td className="p-6 border-l text-center font-bold text-lg text-primary">$10k - $50k</td>
                </tr>
                <tr>
                  <td className="p-6 font-medium text-muted-foreground">Risk Level</td>
                  <td className="p-6 border-l text-center">Medium</td>
                  <td className="p-6 border-l text-center">Low</td>
                  <td className="p-6 border-l text-center">High</td>
                </tr>
                <tr>
                  <td className="p-6 font-medium text-muted-foreground">Profit Margin</td>
                  <td className="p-6 border-l text-center text-green-600 font-medium">20% - 30%</td>
                  <td className="p-6 border-l text-center text-green-600 font-medium">40% - 60%</td>
                  <td className="p-6 border-l text-center text-green-600 font-medium">60% - 80%</td>
                </tr>
                <tr>
                  <td className="p-6 font-medium text-muted-foreground">Physical Location Required</td>
                  <td className="p-6 border-l text-center"><Check className="mx-auto text-green-500" /></td>
                  <td className="p-6 border-l text-center"><Check className="mx-auto text-green-500" /></td>
                  <td className="p-6 border-l text-center"><X className="mx-auto text-red-500" /></td>
                </tr>
                <tr>
                  <td className="p-6 font-medium text-muted-foreground">Scalability</td>
                  <td className="p-6 border-l text-center">Moderate</td>
                  <td className="p-6 border-l text-center">Moderate</td>
                  <td className="p-6 border-l text-center text-primary font-bold">Very High</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Financial Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="name" stroke="#888888" />
                    <YAxis stroke="#888888" />
                    <RechartsTooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} contentStyle={{ borderRadius: '8px' }} />
                    <Legend />
                    <Bar dataKey="Cloud Kitchen" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="EV Charging" fill="#10b981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="AI Agency" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
