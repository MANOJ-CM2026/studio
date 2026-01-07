"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TestTube, Users, Stethoscope } from "lucide-react";
import { dashboardStats } from "@/lib/placeholder-data";

const stats = [
  {
    title: "Total Patients",
    value: dashboardStats.totalPatients.toLocaleString(),
    icon: Users,
    description: "All registered patients",
  },
  {
    title: "Today's Patients",
    value: dashboardStats.todaysPatients.toLocaleString(),
    icon: Stethoscope,
    description: "Patients seen today",
  },
  {
    title: "Lab Tests Today",
    value: dashboardStats.labTestsToday.toLocaleString(),
    icon: TestTube,
    description: "Tests processed today",
  },
  {
    title: "Revenue",
    value: `$${dashboardStats.revenue.toLocaleString()}`,
    icon: DollarSign,
    description: "Today's total revenue",
  },
];

export function StatCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
