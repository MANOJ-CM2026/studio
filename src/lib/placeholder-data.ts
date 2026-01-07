export const patients = [
  { id: 'PID-001', name: 'John Doe', age: 45, gender: 'Male', phone: '123-456-7890', status: 'Admitted' },
  { id: 'PID-002', name: 'Jane Smith', age: 32, gender: 'Female', phone: '234-567-8901', status: 'Discharged' },
  { id: 'PID-003', name: 'Peter Jones', age: 67, gender: 'Male', phone: '345-678-9012', status: 'Outpatient' },
  { id: 'PID-004', name: 'Mary Johnson', age: 28, gender: 'Female', phone: '456-789-0123', status: 'Admitted' },
  { id: 'PID-005', name: 'David Williams', age: 53, gender: 'Male', phone: '567-890-1234', status: 'Discharged' },
];

export const doctors = [
  { id: 'DOC-001', name: 'Dr. Emily Carter', specialization: 'Cardiology', phone: '555-0101', fee: 250 },
  { id: 'DOC-002', name: 'Dr. Ben Hanson', specialization: 'Neurology', phone: '555-0102', fee: 300 },
  { id: 'DOC-003', name: 'Dr. Olivia Chen', specialization: 'Pediatrics', phone: '555-0103', fee: 150 },
  { id: 'DOC-004', name: 'Dr. Marcus Rodriguez', specialization: 'Orthopedics', phone: '555-0104', fee: 200 },
];

export const labTests = [
    { id: 'LT-001', name: 'Complete Blood Count (CBC)', category: 'Hematology', range: 'Varies', unit: '', price: 75, status: 'Active' },
    { id: 'LT-002', name: 'Lipid Panel', category: 'Chemistry', range: '<200 mg/dL', unit: 'mg/dL', price: 120, status: 'Active' },
    { id: 'LT-003', name: 'Thyroid Stimulating Hormone (TSH)', category: 'Endocrinology', range: '0.4-4.0 mIU/L', unit: 'mIU/L', price: 90, status: 'Inactive' },
    { id: 'LT-004', name: 'Urinalysis', category: 'Microbiology', range: 'N/A', unit: '', price: 50, status: 'Active' },
];

export const medicines = [
  { id: 'MED-001', name: 'Paracetamol 500mg', batchNo: 'P500-A01', expiryDate: '2025-12-31', stock: 1500, price: 5 },
  { id: 'MED-002', name: 'Amoxicillin 250mg', batchNo: 'AMX-B02', expiryDate: '2024-10-31', stock: 800, price: 12 },
  { id: 'MED-003', name: 'Atorvastatin 20mg', batchNo: 'ATV-C03', expiryDate: '2026-05-31', stock: 45, price: 25 },
  { id: 'MED-004', name: 'Metformin 850mg', batchNo: 'MET-D04', expiryDate: '2025-08-31', stock: 1200, price: 8 },
  { id: 'MED-005', name: 'Ibuprofen 200mg', batchNo: 'IBU-E05', expiryDate: '2024-09-30', stock: 20, price: 7 },
];

export const recentActivity = [
  { description: 'New patient John Doe registered.', time: '10 minutes ago', type: 'patient' },
  { description: 'Dr. Carter completed a consultation.', time: '25 minutes ago', type: 'doctor' },
  { description: 'Lab results for Jane Smith are ready.', time: '1 hour ago', type: 'lab' },
  { description: 'New bill generated for Peter Jones.', time: '2 hours ago', type: 'billing' },
  { description: 'Pharmacy stock for Atorvastatin is low.', time: '3 hours ago', type: 'pharmacy' },
];

export const dashboardStats = {
  totalPatients: 1254,
  todaysPatients: 42,
  labTestsToday: 18,
  revenue: 15600,
};
