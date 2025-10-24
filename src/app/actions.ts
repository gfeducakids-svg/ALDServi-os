'use server';

import { getRecommendationsFromPrompt } from '@/ai/flows/recommendations-from-prompt';

export async function getRecommendationsAction(prompt: string) {
  if (!prompt) {
    return { recommendations: [] };
  }
  try {
    const result = await getRecommendationsFromPrompt({ prompt });
    return result;
  } catch (error) {
    console.error(error);
    return { recommendations: [], error: 'Failed to get recommendations.' };
  }
}
