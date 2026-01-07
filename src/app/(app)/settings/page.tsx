import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage application and user settings.
        </p>
      </div>
      <Card className="flex flex-col items-center justify-center text-center p-12">
        <CardHeader>
            <div className="mx-auto bg-muted p-4 rounded-full mb-4">
                <Settings className="h-12 w-12 text-muted-foreground" />
            </div>
            <CardTitle>Settings Module</CardTitle>
            <CardDescription>This section is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">User profile management, application preferences, and role configurations will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
