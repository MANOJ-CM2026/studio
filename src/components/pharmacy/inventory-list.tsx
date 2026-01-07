"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { medicines } from "@/lib/placeholder-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MedicineForm } from "./medicine-form";
import { format } from "date-fns";

const LOW_STOCK_THRESHOLD = 50;

export function InventoryList() {
  const [data, setData] = React.useState(medicines);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [editingMedicine, setEditingMedicine] = React.useState(null);
  const [isFormOpen, setIsFormOpen] = React.useState(false);

  const filteredData = data.filter((med) =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.batchNo.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleAdd = () => {
    setEditingMedicine(null);
    setIsFormOpen(true);
  };
  
  const handleEdit = (med) => {
    setEditingMedicine(med);
    setIsFormOpen(true);
  };

  const handleDelete = (medId) => {
    setData(data.filter(m => m.id !== medId));
  }

  const handleSave = (medData) => {
    if (editingMedicine) {
      setData(data.map(m => m.id === medData.id ? medData : m));
    } else {
      setData([...data, { ...medData, id: `MED-00${data.length + 1}` }]);
    }
    setIsFormOpen(false);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Medicine Inventory</CardTitle>
            <Button onClick={handleAdd}>Add New Medicine</Button>
          </div>
          <div className="mt-4">
            <Input
              placeholder="Search by name or batch no..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine Name</TableHead>
                <TableHead>Batch No</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((med) => (
                <TableRow key={med.id}>
                  <TableCell className="font-medium">{med.name}</TableCell>
                  <TableCell>{med.batchNo}</TableCell>
                  <TableCell>{format(new Date(med.expiryDate), "MM/dd/yyyy")}</TableCell>
                  <TableCell>
                    {med.stock < LOW_STOCK_THRESHOLD ? (
                       <Badge variant="destructive">Low Stock ({med.stock})</Badge>
                    ) : (
                      med.stock
                    )}
                  </TableCell>
                  <TableCell>${med.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(med)}>
                          <Pencil className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(med.id)}>
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <MedicineForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)}
        onSave={handleSave}
        medicine={editingMedicine}
      />
    </>
  );
}
