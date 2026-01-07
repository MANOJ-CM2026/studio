'use server';

import { summarizeMedicalNotes } from '@/ai/flows/summarize-medical-notes';
import { z } from 'zod';

const formSchema = z.object({
  medicalNotes: z.string().min(10, "Medical notes must be at least 10 characters long."),
});

export type SummaryState = {
    message?: string | null;
    summary?: string | null;
    errors?: {
        medicalNotes?: string[] | undefined;
    } | null;
};

export async function getSummary(prevState: SummaryState, formData: FormData): Promise<SummaryState> {
  const validatedFields = formSchema.safeParse({
    medicalNotes: formData.get('medicalNotes'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
      summary: null,
    };
  }
  
  try {
    const result = await summarizeMedicalNotes({ medicalNotes: validatedFields.data.medicalNotes });
    return {
      message: 'Summary generated successfully.',
      summary: result.summary,
      errors: null,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to generate summary. Please try again later.',
      summary: null,
      errors: null,
    };
  }
}
