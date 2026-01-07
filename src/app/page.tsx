import { LoginForm } from "@/components/auth/login-form";
import { HeartPulse } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <div className="bg-primary/10 text-primary p-4 rounded-full">
            <HeartPulse className="h-10 w-10" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-center mb-2 text-foreground">
          MediTrack Pro
        </h1>
        <p className="text-center text-muted-foreground mb-8">
          Hospital Management System
        </p>
        <LoginForm />
      </div>
      <footer className="absolute bottom-4 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} MediTrack Pro. All Rights Reserved.
      </footer>
    </main>
  );
}
