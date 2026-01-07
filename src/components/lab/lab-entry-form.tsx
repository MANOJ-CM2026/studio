"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { patients, labTests } from "@/lib/placeholder-data";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2 } from "lucide-react";

export function LabEntryForm() {
  const { toast } = useToast();
  const [selectedPatient, setSelectedPatient] = React.useState(null);
  const [selectedTests, setSelectedTests] = React.useState({});
  const [results, setResults] = React.useState("");
  const [status, setStatus] = React.useState("Pending");
  const [isLoading, setIsLoading] = React.useState(false);

  const handleTestSelection = (testId, checked) => {
    setSelectedTests(prev => {
      const newSelection = { ...prev };
      if (checked) {
        newSelection[testId] = true;
      } else {
        delete newSelection[testId];
      }
      return newSelection;
    });
  };

  const handleSubmit = async () => {
    if (!selectedPatient || Object.keys(selectedTests).length === 0) {
      toast({
        title: "Incomplete Form",
        description: "Please select a patient and at least one lab test.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real app, you would save this data to Firestore.
    console.log({
      patientId: selectedPatient,
      testIds: Object.keys(selectedTests),
      results,
      status,
    });
    
    toast({
      title: "Lab Entry Saved",
      description: `Results for patient ${selectedPatient} have been recorded.`,
    });

    // Reset form
    setSelectedPatient(null);
    setSelectedTests({});
    setResults("");
    setStatus("Pending");
    setIsLoading(false);
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>New Lab Entry</CardTitle>
        <CardDescription>Fill in the details below to create a new lab test record.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Select Patient</Label>
          <Select value={selectedPatient} onValueChange={setSelectedPatient}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a patient..." />
            </SelectTrigger>
            <SelectContent>
              {patients.map(p => (
                <SelectItem key={p.id} value={p.id}>{p.name} ({p.id})</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        <div className="space-y-2">
          <Label>Select Lab Tests</Label>
          <ScrollArea className="h-48 w-full rounded-md border p-4">
            <div className="space-y-4">
              {labTests.filter(t => t.status === 'Active').map(test => (
                <div key={test.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={test.id} 
                    checked={!!selectedTests[test.id]}
                    onCheckedChange={(checked) => handleTestSelection(test.id, checked)}
                  />
                  <Label htmlFor={test.id} className="font-normal w-full flex justify-between">
                    <span>{test.name}</span>
                    <span className="text-muted-foreground">${test.price.toFixed(2)}</span>
                  </Label>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        <Separator />

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="results">Result Entry</Label>
            <Textarea
              id="results"
              placeholder="Enter lab test results here..."
              rows={5}
              value={results}
              onChange={(e) => setResults(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <RadioGroup value={status} onValueChange={setStatus} className="mt-2 space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Pending" id="pending" />
                <Label htmlFor="pending" className="font-normal">Pending</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Completed" id="completed" />
                <Label htmlFor="completed" className="font-normal">Completed</Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        <Button onClick={handleSubmit} disabled={isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Lab Entry"
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
