"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect } from "react";
import { format } from "date-fns";

const medicineSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  batchNo: z.string().min(1, "Batch No. is required"),
  expiryDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: "Expiry date is required",
  }),
  stock: z.coerce.number().min(0, "Stock must be a positive number"),
  price: z.coerce.number().min(0, "Price must be a positive number"),
});

export function MedicineForm({ isOpen, onClose, onSave, medicine }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(medicineSchema),
  });
  
  useEffect(() => {
    if (medicine) {
      reset({
        ...medicine,
        expiryDate: format(new Date(medicine.expiryDate), "yyyy-MM-dd"),
      });
    } else {
      reset({
        name: "",
        batchNo: "",
        expiryDate: "",
        stock: 0,
        price: 0,
      });
    }
  }, [medicine, isOpen, reset]);


  const onSubmit = (data) => {
    onSave(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{medicine ? "Edit Medicine" : "Add New Medicine"}</DialogTitle>
          <DialogDescription>
            {medicine ? "Update the medicine details." : "Enter the new medicine details."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 py-4">
            <div className="space-y-1">
              <Label htmlFor="name">Medicine Name</Label>
              <Input id="name" {...register("name")} className={errors.name ? 'border-red-500' : ''} />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="batchNo">Batch No.</Label>
                <Input id="batchNo" {...register("batchNo")} className={errors.batchNo ? 'border-red-500' : ''} />
                {errors.batchNo && <p className="text-red-500 text-xs mt-1">{errors.batchNo.message}</p>}
              </div>
              <div className="space-y-1">
                <Label htmlFor="expiryDate">Expiry Date</Label>
                <Input id="expiryDate" type="date" {...register("expiryDate")} className={errors.expiryDate ? 'border-red-500' : ''} />
                {errors.expiryDate && <p className="text-red-500 text-xs mt-1">{errors.expiryDate.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="stock">Stock</Label>
                <Input id="stock" type="number" {...register("stock")} className={errors.stock ? 'border-red-500' : ''}/>
                {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock.message}</p>}
              </div>
               <div className="space-y-1">
                <Label htmlFor="price">Price</Label>
                <Input id="price" type="number" step="0.01" {...register("price")} className={errors.price ? 'border-red-500' : ''}/>
                {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save Medicine</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
