import { InventoryList } from "@/components/pharmacy/inventory-list";

export default function PharmacyPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Pharmacy Inventory</h1>
        <p className="text-muted-foreground">
          Track medicine stock, batch numbers, and expiry dates.
        </p>
      </div>
      <InventoryList />
    </div>
  );
}
