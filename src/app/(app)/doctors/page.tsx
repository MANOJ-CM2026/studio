import { DoctorList } from "@/components/doctors/doctor-list";

export default function DoctorsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Doctor Management</h1>
        <p className="text-muted-foreground">
          Manage doctor profiles, specializations, and fees.
        </p>
      </div>
      <DoctorList />
    </div>
  );
}
