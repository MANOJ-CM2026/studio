import { LabTestList } from "@/components/lab/lab-test-list";

export default function LabMasterPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Lab Test Master</h1>
        <p className="text-muted-foreground">
          Manage all available lab tests, their categories, and pricing.
        </p>
      </div>
      <LabTestList />
    </div>
  );
}
