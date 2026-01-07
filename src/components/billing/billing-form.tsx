"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { patients, doctors } from "@/lib/placeholder-data";
import { PlusCircle, MinusCircle, Printer, Download, Save, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { InvoicePreview } from "./invoice-preview";
import { format } from "date-fns";

export function BillingForm() {
    const { toast } = useToast();
    const [patient, setPatient] = React.useState(null);
    const [doctor, setDoctor] = React.useState(null);
    const [admissionDate, setAdmissionDate] = React.useState('');
    const [dischargeDate, setDischargeDate] = React.useState('');
    const [notes, setNotes] = React.useState('');
    
    const [items, setItems] = React.useState([
        { particulars: '', quantity: 1, rate: 0 },
    ]);
    const [tax, setTax] = React.useState(0);
    const [claim, setClaim] = React.useState(0);
    const [paid, setPaid] = React.useState(0);

    const [isLoading, setIsLoading] = React.useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = React.useState(false);

    React.useEffect(() => {
        if (doctor) {
            const consultationFeeItem = { particulars: `Consultation Fee - ${doctor.name}`, quantity: 1, rate: doctor.fee };
            const existingConsultation = items.find(item => item.particulars.startsWith('Consultation Fee'));
            if(existingConsultation) {
                setItems(items.map(item => item.particulars.startsWith('Consultation Fee') ? consultationFeeItem : item));
            } else {
                 // if the first item is empty, replace it, otherwise add a new one.
                if (items.length === 1 && items[0].particulars === '') {
                    setItems([consultationFeeItem]);
                } else {
                    setItems([consultationFeeItem, ...items]);
                }
            }
        }
    }, [doctor]);

    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const addItem = () => {
        setItems([...items, { particulars: '', quantity: 1, rate: 0 }]);
    };

    const removeItem = (index) => {
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
    };

    const subtotal = items.reduce((acc, item) => acc + item.quantity * item.rate, 0);
    const totalDue = subtotal + (subtotal * tax / 100) - claim - paid;

    const billData = {
        patient,
        doctor,
        admissionDate,
        dischargeDate,
        items,
        notes,
        subtotal,
        tax,
        claim,
        paid,
        totalDue,
        invoiceNumber: `INV-${Date.now()}`,
        invoiceDate: new Date(),
    };

    const handleSave = async () => {
        if (!patient || !doctor) {
            toast({
                title: "Incomplete Form",
                description: "Please select a patient and a doctor.",
                variant: "destructive",
            });
            return;
        }
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        toast({
            title: "Bill Saved",
            description: `Bill for ${patient.name} has been successfully saved.`,
        });
        setIsLoading(false);
    }
    
    const handlePrint = () => {
        if (!patient || !doctor) return;
        setIsPreviewOpen(true);
    }

    return (
        <>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <Card>
                    <CardHeader><CardTitle>Patient & Doctor Details</CardTitle></CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label>Select Patient</Label>
                            <Select onValueChange={(val) => setPatient(patients.find(p => p.id === val))}>
                                <SelectTrigger><SelectValue placeholder="Choose a patient..." /></SelectTrigger>
                                <SelectContent>{patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name} ({p.id})</SelectItem>)}</SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Select Doctor</Label>
                            <Select onValueChange={(val) => setDoctor(doctors.find(d => d.id === val))}>
                                <SelectTrigger><SelectValue placeholder="Choose a doctor..." /></SelectTrigger>
                                <SelectContent>{doctors.map(d => <SelectItem key={d.id} value={d.id}>{d.name} ({d.specialization})</SelectItem>)}</SelectContent>
                            </Select>
                        </div>
                        {patient && <div className="bg-muted p-4 rounded-lg space-y-1 text-sm">
                            <h3 className="font-semibold">Patient Details</h3>
                            <p><strong>Name:</strong> {patient.name}</p>
                            <p><strong>Age:</strong> {patient.age}, <strong>Gender:</strong> {patient.gender}</p>
                            <p><strong>Phone:</strong> {patient.phone}</p>
                        </div>}
                        {doctor && <div className="bg-muted p-4 rounded-lg space-y-1 text-sm">
                            <h3 className="font-semibold">Doctor Details</h3>
                            <p><strong>Name:</strong> {doctor.name}</p>
                            <p><strong>Specialization:</strong> {doctor.specialization}</p>
                            <p><strong>Fee:</strong> ${doctor.fee.toFixed(2)}</p>
                        </div>}
                        <div className="space-y-2">
                            <Label>Admission Date</Label>
                            <Input type="date" value={admissionDate} onChange={e => setAdmissionDate(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Discharge Date</Label>
                            <Input type="date" value={dischargeDate} onChange={e => setDischargeDate(e.target.value)} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle>Billing Items</CardTitle>
                            <Button variant="outline" size="sm" onClick={addItem}><PlusCircle className="mr-2 h-4 w-4" />Add Row</Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[50px]">No</TableHead>
                                    <TableHead>Particulars</TableHead>
                                    <TableHead className="w-[100px]">Quantity</TableHead>
                                    <TableHead className="w-[120px]">Rate</TableHead>
                                    <TableHead className="w-[120px] text-right">Amount</TableHead>
                                    <TableHead className="w-[50px]"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {items.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell><Input value={item.particulars} onChange={e => handleItemChange(index, 'particulars', e.target.value)} /></TableCell>
                                        <TableCell><Input type="number" value={item.quantity} onChange={e => handleItemChange(index, 'quantity', parseFloat(e.target.value))} /></TableCell>
                                        <TableCell><Input type="number" value={item.rate} onChange={e => handleItemChange(index, 'rate', parseFloat(e.target.value))} /></TableCell>
                                        <TableCell className="text-right">${(item.quantity * item.rate).toFixed(2)}</TableCell>
                                        <TableCell>
                                            <Button variant="ghost" size="icon" onClick={() => removeItem(index)} disabled={items.length === 1}>
                                                <MinusCircle className="h-4 w-4 text-red-500" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1 space-y-6">
                <Card>
                    <CardHeader><CardTitle>Billing Summary</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                            <Label>Subtotal</Label>
                            <span className="font-semibold">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <Label>Tax (%)</Label>
                            <Input type="number" className="w-24" value={tax} onChange={e => setTax(parseFloat(e.target.value))} />
                        </div>
                        <div className="flex justify-between items-center">
                            <Label>Medical Claim</Label>
                            <Input type="number" className="w-32" value={claim} onChange={e => setClaim(parseFloat(e.target.value))} />
                        </div>
                        <div className="flex justify-between items-center">
                            <Label>Paid Amount</Label>
                            <Input type="number" className="w-32" value={paid} onChange={e => setPaid(parseFloat(e.target.value))} />
                        </div>
                        <div className="flex justify-between items-center text-lg font-bold bg-muted p-3 rounded-md">
                            <Label>Total Due</Label>
                            <span>${totalDue.toFixed(2)}</span>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Notes</CardTitle></CardHeader>
                    <CardContent>
                        <Textarea placeholder="Add any notes or remarks..." value={notes} onChange={e => setNotes(e.target.value)} />
                    </CardContent>
                </Card>
                <div className="space-y-2">
                    <Button className="w-full" onClick={handleSave} disabled={isLoading}>
                        {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" />Save Bill</>}
                    </Button>
                    <Button variant="outline" className="w-full" onClick={handlePrint}><Printer className="mr-2 h-4 w-4" />Print Bill</Button>
                    <Button variant="secondary" className="w-full" onClick={handlePrint}><Download className="mr-2 h-4 w-4" />Download Bill as PDF</Button>
                </div>
            </div>
        </div>
        <InvoicePreview 
            isOpen={isPreviewOpen} 
            onClose={() => setIsPreviewOpen(false)}
            data={billData}
        />
        </>
    );
}
