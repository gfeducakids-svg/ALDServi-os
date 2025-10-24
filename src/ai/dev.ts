import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-service-reviews.ts';
import '@/ai/flows/chat-flow.ts';
import '@/ai/flows/speech-to-text-flow.ts';
