"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { recentActivity } from "@/lib/placeholder-data";
import { Users, Stethoscope, Beaker, FileText, Pill } from "lucide-react";

const iconMap = {
  patient: Users,
  doctor: Stethoscope,
  lab: Beaker,
  billing: FileText,
  pharmacy: Pill,
};

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>A log of the latest events in the system.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {recentActivity.map((activity, index) => {
          const Icon = iconMap[activity.type] || Users;
          return (
            <div key={index} className="flex items-start gap-4">
              <div className="bg-muted p-2 rounded-full">
                <Icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">{activity.description}</p>
                <p className="text-sm text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
