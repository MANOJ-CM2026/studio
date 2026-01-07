import { PatientList } from "@/components/patients/patient-list";

export default function PatientsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Patient Management</h1>
        <p className="text-muted-foreground">
          Search, view, add, and edit patient records.
        </p>
      </div>
      <PatientList />
    </div>
  );
}
