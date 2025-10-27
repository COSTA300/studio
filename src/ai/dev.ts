'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/predict-upcoming-financial-events.ts';
import '@/ai/flows/generate-financial-report.ts';
import '@/ai/flows/chatbot.ts';
