import { BillingForm } from "@/components/billing/billing-form";

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Create Bill</h1>
        <p className="text-muted-foreground">
          Generate a detailed bill for patient services.
        </p>
      </div>
      <BillingForm />
    </div>
  );
}
