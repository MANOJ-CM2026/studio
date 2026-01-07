import { LabEntryForm } from "@/components/lab/lab-entry-form";

export default function LabEntryPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Lab Test Entry</h1>
        <p className="text-muted-foreground">
          Select a patient, choose tests, and record the results.
        </p>
      </div>
      <LabEntryForm />
    </div>
  );
}
