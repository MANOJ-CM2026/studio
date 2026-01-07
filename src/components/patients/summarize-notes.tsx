"use client";

import { useActionState, useEffect, useRef } from "react";
import { getSummary, type SummaryState } from "@/app/actions";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

const initialState: SummaryState = {
  message: null,
  summary: null,
  errors: null,
};

export function SummarizeNotes({ isOpen, onClose }) {
  const [state, formAction, isPending] = useActionState(getSummary, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if(!isOpen) {
      // Reset state when dialog is closed
      formRef.current?.reset();
      // A bit of a hack to reset the action state, not officially supported but works
      getSummary(initialState, new FormData());
    }
  }, [isOpen]);

  useEffect(() => {
    if (state.message && state.message !== 'Invalid form data.') {
      toast({
        title: state.errors ? 'Error' : 'Success',
        description: state.message,
        variant: state.errors ? 'destructive' : 'default',
      });
    }
  }, [state, toast]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>AI Medical Note Summarization</DialogTitle>
          <DialogDescription>
            Enter the patient's medical notes below to generate a concise summary.
          </DialogDescription>
        </DialogHeader>
        <form ref={formRef} action={formAction}>
          <div className="grid gap-4 py-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="medicalNotes">Patient Medical Notes</Label>
              <Textarea
                placeholder="Type or paste medical notes here... e.g., Patient presents with a chief complaint of chest pain..."
                id="medicalNotes"
                name="medicalNotes"
                rows={10}
              />
              {state?.errors?.medicalNotes && (
                <p className="text-sm text-red-500">{state.errors.medicalNotes[0]}</p>
              )}
            </div>

            {state?.summary && (
              <Alert>
                 <Sparkles className="h-4 w-4" />
                <AlertTitle>Generated Summary</AlertTitle>
                <AlertDescription className="prose prose-sm max-w-none">
                  <p>{state.summary}</p>
                </AlertDescription>
              </Alert>
            )}

             {state?.message && !state.summary && state.errors && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  {state.message}
                </AlertDescription>
              </Alert>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Summarizing...
                </>
              ) : (
                "Summarize"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
