'use server';
/**
 * @fileOverview Highlights key positive aspects of customer testimonials.
 *
 * - highlightKeyAspects - A function that takes a testimonial and returns the highlighted key aspects.
 * - HighlightKeyAspectsInput - The input type for the highlightKeyAspects function.
 * - HighlightKeyAspectsOutput - The return type for the highlightKeyAspects function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HighlightKeyAspectsInputSchema = z.object({
  testimonial: z.string().describe('The customer testimonial text.'),
});
export type HighlightKeyAspectsInput = z.infer<typeof HighlightKeyAspectsInputSchema>;

const HighlightKeyAspectsOutputSchema = z.object({
  highlightedAspects: z
    .string()
    .describe('The key positive aspects of the testimonial.'),
});
export type HighlightKeyAspectsOutput = z.infer<typeof HighlightKeyAspectsOutputSchema>;

export async function highlightKeyAspects(
  input: HighlightKeyAspectsInput
): Promise<HighlightKeyAspectsOutput> {
  return highlightKeyAspectsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'highlightKeyAspectsPrompt',
  input: {schema: HighlightKeyAspectsInputSchema},
  output: {schema: HighlightKeyAspectsOutputSchema},
  prompt: `You are an AI expert in understanding customer testimonials.
  Your task is to analyze the testimonial and identify the most impactful and positive aspects.
  Highlight these key aspects in a concise and clear manner. Focus on what makes the business trustworthy and valuable to customers.

  Testimonial: {{{testimonial}}}
  \n  Highlighted Aspects:`,
});

const highlightKeyAspectsFlow = ai.defineFlow(
  {
    name: 'highlightKeyAspectsFlow',
    inputSchema: HighlightKeyAspectsInputSchema,
    outputSchema: HighlightKeyAspectsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
