'use server';

/**
 * @fileOverview A service review summarization AI agent.
 *
 * - summarizeServiceReviews - A function that handles the service review summarization process.
 * - SummarizeServiceReviewsInput - The input type for the summarizeServiceReviews function.
 * - SummarizeServiceReviewsOutput - The return type for the summarizeServiceReviews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeServiceReviewsInputSchema = z.object({
  serviceReviews: z.string().describe('The reviews of the service.'),
});
export type SummarizeServiceReviewsInput = z.infer<typeof SummarizeServiceReviewsInputSchema>;

const SummarizeServiceReviewsOutputSchema = z.object({
  summary: z.string().describe('The summarized reviews of the service.'),
});
export type SummarizeServiceReviewsOutput = z.infer<typeof SummarizeServiceReviewsOutputSchema>;

export async function summarizeServiceReviews(input: SummarizeServiceReviewsInput): Promise<SummarizeServiceReviewsOutput> {
  return summarizeServiceReviewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeServiceReviewsPrompt',
  input: {schema: SummarizeServiceReviewsInputSchema},
  output: {schema: SummarizeServiceReviewsOutputSchema},
  prompt: `You are an AI expert in summarizing service reviews.

  Summarize the following service reviews in a way that is easy to understand and identify areas for improvement.

  Service Reviews: {{{serviceReviews}}}`,
});

const summarizeServiceReviewsFlow = ai.defineFlow(
  {
    name: 'summarizeServiceReviewsFlow',
    inputSchema: SummarizeServiceReviewsInputSchema,
    outputSchema: SummarizeServiceReviewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
