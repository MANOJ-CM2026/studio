import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Reports</h1>
        <p className="text-muted-foreground">
          Generate and view various hospital reports.
        </p>
      </div>
      <Card className="flex flex-col items-center justify-center text-center p-12">
        <CardHeader>
            <div className="mx-auto bg-muted p-4 rounded-full mb-4">
                <BarChart3 className="h-12 w-12 text-muted-foreground" />
            </div>
            <CardTitle>Reports Module</CardTitle>
            <CardDescription>This section is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">Detailed financial, patient, and operational reports will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
