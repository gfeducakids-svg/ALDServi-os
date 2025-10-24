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
  serviceReviews: z.string().describe('As avaliações do serviço.'),
});
export type SummarizeServiceReviewsInput = z.infer<typeof SummarizeServiceReviewsInputSchema>;

const SummarizeServiceReviewsOutputSchema = z.object({
  summary: z.string().describe('O resumo das avaliações do serviço.'),
});
export type SummarizeServiceReviewsOutput = z.infer<typeof SummarizeServiceReviewsOutputSchema>;

export async function summarizeServiceReviews(input: SummarizeServiceReviewsInput): Promise<SummarizeServiceReviewsOutput> {
  return summarizeServiceReviewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeServiceReviewsPrompt',
  input: {schema: SummarizeServiceReviewsInputSchema},
  output: {schema: SummarizeServiceReviewsOutputSchema},
  prompt: `Você é um especialista em IA para resumir avaliações de serviços.

  Resuma as seguintes avaliações de serviço de uma forma que seja fácil de entender e identificar áreas para melhoria.

  Avaliações do Serviço: {{{serviceReviews}}}`,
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
