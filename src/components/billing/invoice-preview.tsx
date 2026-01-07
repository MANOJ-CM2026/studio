"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { HeartPulse, Download, Printer } from "lucide-react";
import { format } from 'date-fns';

export function InvoicePreview({ isOpen, onClose, data }) {
    
    const handlePrint = () => {
        // This relies on the print-specific CSS in globals.css
        window.print();
    };

    const handleDownload = () => {
        alert("PDF download functionality would be implemented here, e.g., using jsPDF.");
    };

    if (!data.patient || !data.doctor) {
        return null;
    }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0">
        <div className="p-6 no-print">
            <DialogHeader>
            <DialogTitle>Invoice Preview</DialogTitle>
            <DialogDescription>
                Review the invoice before printing or downloading.
            </DialogDescription>
            </DialogHeader>
        </div>
        
        <div id="invoice-content" className="printable-content p-8 bg-white text-black">
          <div className="flex justify-between items-start mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <HeartPulse className="h-10 w-10 text-primary" />
                <h1 className="text-3xl font-bold text-gray-800">MediTrack Pro</h1>
              </div>
              <p className="text-gray-500">123 Health St, Wellness City, 90210</p>
              <p className="text-gray-500">contact@meditrack.pro | (123) 456-7890</p>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-semibold text-gray-700">INVOICE</h2>
              <p className="text-gray-500"><strong>Invoice No:</strong> {data.invoiceNumber}</p>
              <p className="text-gray-500"><strong>Date:</strong> {format(data.invoiceDate, 'MMMM dd, yyyy')}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="border p-4 rounded-lg">
              <h3 className="font-semibold mb-2 text-gray-600">Patient Details</h3>
              <p><strong>Name:</strong> {data.patient.name}</p>
              <p><strong>Age/Gender:</strong> {data.patient.age} / {data.patient.gender}</p>
              <p><strong>Phone:</strong> {data.patient.phone}</p>
            </div>
            <div className="border p-4 rounded-lg">
                <h3 className="font-semibold mb-2 text-gray-600">Doctor Details</h3>
                <p><strong>Name:</strong> {data.doctor.name}</p>
                <p><strong>Specialization:</strong> {data.doctor.specialization}</p>
            </div>
          </div>
          
           { (data.admissionDate || data.dischargeDate) &&
            <div className="grid grid-cols-2 gap-8 mb-8 border p-4 rounded-lg">
                <div><h3 className="font-semibold text-gray-600">Admission Date</h3><p>{data.admissionDate ? format(new Date(data.admissionDate), 'MMMM dd, yyyy') : 'N/A'}</p></div>
                <div><h3 className="font-semibold text-gray-600">Discharge Date</h3><p>{data.dischargeDate ? format(new Date(data.dischargeDate), 'MMMM dd, yyyy') : 'N/A'}</p></div>
            </div>
           }

          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[50px]">No</TableHead>
                <TableHead>Particulars</TableHead>
                <TableHead>Qty</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.items.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.particulars}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>${item.rate.toFixed(2)}</TableCell>
                  <TableCell className="text-right">${(item.quantity * item.rate).toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex justify-end mt-8">
            <div className="w-full max-w-sm space-y-3">
              <div className="flex justify-between"><span>Subtotal:</span><span>${data.subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Tax ({data.tax}%):</span><span>${(data.subtotal * data.tax / 100).toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Medical Claim:</span><span>-${data.claim.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Paid Amount:</span><span>-${data.paid.toFixed(2)}</span></div>
              <div className="flex justify-between text-xl font-bold border-t pt-2"><span>Total Due:</span><span>${data.totalDue.toFixed(2)}</span></div>
            </div>
          </div>
          
          {data.notes && <div className="mt-8 border-t pt-4">
            <h3 className="font-semibold mb-2">Notes:</h3>
            <p className="text-sm text-gray-600">{data.notes}</p>
          </div>}

        </div>

        <DialogFooter className="p-6 no-print bg-secondary/50 border-t">
          <Button type="button" variant="outline" onClick={onClose}>Close</Button>
          <Button type="button" onClick={handleDownload}><Download className="mr-2 h-4 w-4"/>Download PDF</Button>
          <Button type="button" onClick={handlePrint}><Printer className="mr-2 h-4 w-4"/>Print</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
