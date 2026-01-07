"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect } from "react";

const doctorSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  specialization: z.string().min(1, "Specialization is required"),
  phone: z.string().min(1, "Phone number is required"),
  fee: z.coerce.number().min(0, "Fee must be a positive number"),
});

export function DoctorForm({ isOpen, onClose, onSave, doctor }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(doctorSchema),
    defaultValues: {
      name: "",
      specialization: "",
      phone: "",
      fee: 0,
    }
  });

  useEffect(() => {
    if (doctor) {
      reset(doctor);
    } else {
      reset({
        name: "",
        specialization: "",
        phone: "",
        fee: 0,
      });
    }
  }, [doctor, isOpen, reset]);


  const onSubmit = (data) => {
    onSave(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{doctor ? "Edit Doctor" : "Add New Doctor"}</DialogTitle>
          <DialogDescription>
            {doctor ? "Update the doctor's details." : "Enter the new doctor's details."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <div className="col-span-3">
                <Input id="name" {...register("name")} className={errors.name ? 'border-red-500' : ''} />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="specialization" className="text-right">Specialization</Label>
              <div className="col-span-3">
                <Input id="specialization" {...register("specialization")} className={errors.specialization ? 'border-red-500' : ''} />
                {errors.specialization && <p className="text-red-500 text-xs mt-1">{errors.specialization.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone" className="text-right">Phone</Label>
              <div className="col-span-3">
                <Input id="phone" {...register("phone")} className={errors.phone ? 'border-red-500' : ''} />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="fee" className="text-right">Fee</Label>
              <div className="col-span-3">
                <Input id="fee" type="number" step="0.01" {...register("fee")} className={errors.fee ? 'border-red-500' : ''}/>
                {errors.fee && <p className="text-red-500 text-xs mt-1">{errors.fee.message}</p>}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save Doctor</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
