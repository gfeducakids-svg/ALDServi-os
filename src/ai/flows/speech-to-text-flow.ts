'use server';
/**
 * @fileOverview A flow to handle speech-to-text transcription.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const SpeechToTextInputSchema = z.object({
  audio: z.object({
    url: z.string().describe('The base64 encoded audio data URI.'),
    contentType: z.string().describe('The content type of the audio.'),
  }),
});

export type SpeechToTextInput = z.infer<typeof SpeechToTextInputSchema>;

const SpeechToTextOutputSchema = z.object({
  text: z.string().describe('The transcribed text.'),
});

export type SpeechToTextOutput = z.infer<typeof SpeechToTextOutputSchema>;

export async function speechToText(input: SpeechToTextInput): Promise<SpeechToTextOutput> {
  return speechToTextFlow(input);
}

const speechToTextFlow = ai.defineFlow(
  {
    name: 'speechToTextFlow',
    inputSchema: SpeechToTextInputSchema,
    outputSchema: SpeechToTextOutputSchema,
  },
  async (input) => {
    const { text } = await ai.generate({
      model: googleAI.model('gemini-1.5-flash-latest'),
      prompt: [
        {
          text: 'Transcreva o seguinte áudio para texto. Responda apenas com o texto transcrito.',
        },
        { media: input.audio },
      ],
    });

    return { text: text() };
  }
);
