'use server';

/**
 * @fileOverview AI-powered service recommendation flow based on user prompt.
 *
 * - getRecommendationsFromPrompt - A function that takes a user prompt and returns service recommendations.
 * - RecommendationsFromPromptInput - The input type for the getRecommendationsFromPrompt function.
 * - RecommendationsFromPromptOutput - The return type for the getRecommendationsFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendationsFromPromptInputSchema = z.object({
  prompt: z.string().describe('A description of the user needs or desires.'),
});
export type RecommendationsFromPromptInput = z.infer<typeof RecommendationsFromPromptInputSchema>;

const RecommendationsFromPromptOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('An array of service recommendations.'),
});
export type RecommendationsFromPromptOutput = z.infer<typeof RecommendationsFromPromptOutputSchema>;

export async function getRecommendationsFromPrompt(
  input: RecommendationsFromPromptInput
): Promise<RecommendationsFromPromptOutput> {
  return recommendationsFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendationsFromPromptPrompt',
  input: {schema: RecommendationsFromPromptInputSchema},
  output: {schema: RecommendationsFromPromptOutputSchema},
  prompt: `You are a service recommendation expert for Golden Era Services.

  Based on the user's description of their needs and desires, recommend relevant services.
  Return an array of service recommendations. The service recommendations should be tailored to the user's prompt.

  User prompt: {{{prompt}}} `,
});

const recommendationsFromPromptFlow = ai.defineFlow(
  {
    name: 'recommendationsFromPromptFlow',
    inputSchema: RecommendationsFromPromptInputSchema,
    outputSchema: RecommendationsFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
