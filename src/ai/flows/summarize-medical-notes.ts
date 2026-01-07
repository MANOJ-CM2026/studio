'use server';
/**
 * @fileOverview This file defines a Genkit flow for summarizing patient medical notes.
 *
 * - summarizeMedicalNotes - A function that summarizes medical notes for a given patient.
 * - SummarizeMedicalNotesInput - The input type for the summarizeMedicalNotes function.
 * - SummarizeMedicalNotesOutput - The return type for the summarizeMedicalNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeMedicalNotesInputSchema = z.object({
  medicalNotes: z.string().describe('The medical notes to summarize.'),
});
export type SummarizeMedicalNotesInput = z.infer<typeof SummarizeMedicalNotesInputSchema>;

const SummarizeMedicalNotesOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the medical notes.'),
});
export type SummarizeMedicalNotesOutput = z.infer<typeof SummarizeMedicalNotesOutputSchema>;

export async function summarizeMedicalNotes(input: SummarizeMedicalNotesInput): Promise<SummarizeMedicalNotesOutput> {
  return summarizeMedicalNotesFlow(input);
}

const summarizeMedicalNotesPrompt = ai.definePrompt({
  name: 'summarizeMedicalNotesPrompt',
  input: {schema: SummarizeMedicalNotesInputSchema},
  output: {schema: SummarizeMedicalNotesOutputSchema},
  prompt: `You are an AI assistant helping doctors quickly understand patient history.

  Summarize the following medical notes:

  {{medicalNotes}}

  Provide a concise and informative summary.`,
});

const summarizeMedicalNotesFlow = ai.defineFlow(
  {
    name: 'summarizeMedicalNotesFlow',
    inputSchema: SummarizeMedicalNotesInputSchema,
    outputSchema: SummarizeMedicalNotesOutputSchema,
  },
  async input => {
    const {output} = await summarizeMedicalNotesPrompt(input);
    return output!;
  }
);
