'use server';
/**
 * @fileOverview This file implements a Genkit flow for automatically categorizing reported issues.
 *
 * - categorizeReport - A function that categorizes an issue report based on its description.
 * - CategorizeReportInput - The input type for the categorizeReport function.
 * - CategorizeReportOutput - The return type for the categorizeReport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CategorizeReportInputSchema = z.object({
  reportDescription: z.string().describe('The textual description of the issue report.'),
});
export type CategorizeReportInput = z.infer<typeof CategorizeReportInputSchema>;

const CategorizeReportOutputSchema = z.object({
  category: z.enum(['water', 'gas', 'electricity', 'garbage', 'other']).describe('The categorized type of the issue report.'),
  reasoning: z.string().describe('A brief explanation for the categorization.'),
});
export type CategorizeReportOutput = z.infer<typeof CategorizeReportOutputSchema>;

export async function categorizeReport(input: CategorizeReportInput): Promise<CategorizeReportOutput> {
  return categorizeReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeReportPrompt',
  input: { schema: CategorizeReportInputSchema },
  output: { schema: CategorizeReportOutputSchema },
  prompt: `You are an AI assistant specialized in categorizing community issue reports.

Categorize the following issue report description into one of these types: 'water', 'gas', 'electricity', 'garbage', or 'other'.
Provide a brief reasoning for your choice.

Report Description: {{{reportDescription}}}`,
});

const categorizeReportFlow = ai.defineFlow(
  {
    name: 'categorizeReportFlow',
    inputSchema: CategorizeReportInputSchema,
    outputSchema: CategorizeReportOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to categorize report.');
    }
    return output;
  }
);
