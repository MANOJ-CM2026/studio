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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect } from "react";

const testSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  category: z.string().min(1, "Category is required"),
  range: z.string().optional(),
  unit: z.string().optional(),
  price: z.coerce.number().min(0, "Price must be a positive number"),
  status: z.enum(["Active", "Inactive"]),
});

export function LabTestForm({ isOpen, onClose, onSave, test }) {
  const { register, handleSubmit, control, reset, formState: { errors } } = useForm({
    resolver: zodResolver(testSchema),
  });
  
  useEffect(() => {
    if (test) {
      reset(test);
    } else {
      reset({
        name: "",
        category: "",
        range: "",
        unit: "",
        price: 0,
        status: "Active",
      });
    }
  }, [test, isOpen, reset]);


  const onSubmit = (data) => {
    onSave(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{test ? "Edit Lab Test" : "Add New Lab Test"}</DialogTitle>
          <DialogDescription>
            {test ? "Update the test details." : "Enter the new test details."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 py-4">
            <div className="space-y-1">
              <Label htmlFor="name">Test Name</Label>
              <Input id="name" {...register("name")} className={errors.name ? 'border-red-500' : ''} />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor="category">Category</Label>
              <Input id="category" {...register("category")} className={errors.category ? 'border-red-500' : ''} />
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="range">Normal Range</Label>
                <Input id="range" {...register("range")} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="unit">Unit</Label>
                <Input id="unit" {...register("unit")} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="price">Price</Label>
                <Input id="price" type="number" step="0.01" {...register("price")} className={errors.price ? 'border-red-500' : ''}/>
                {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
              </div>
              <div className="space-y-1">
                <Label htmlFor="status">Status</Label>
                 <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="Inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save Test</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
