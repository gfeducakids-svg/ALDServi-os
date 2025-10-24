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
  prompt: z.string().describe('Uma descrição das necessidades ou desejos do usuário.'),
});
export type RecommendationsFromPromptInput = z.infer<typeof RecommendationsFromPromptInputSchema>;

const RecommendationsFromPromptOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('Uma lista de recomendações de serviços.'),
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
  prompt: `Você é um especialista em recomendação de serviços para a Golden Era Services.

  Com base na descrição das necessidades e desejos do usuário, recomende serviços relevantes.
  Retorne uma lista de recomendações de serviços. As recomendações de serviço devem ser adaptadas ao prompt do usuário.

  Prompt do usuário: {{{prompt}}} `,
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
