'use server';

/**
 * @fileOverview Predicts upcoming financial events based on past financial data.
 *
 * - predictUpcomingFinancialEvents - A function that predicts upcoming financial events.
 * - PredictUpcomingFinancialEventsInput - The input type for the predictUpcomingFinancialEvents function.
 * - PredictUpcomingFinancialEventsOutput - The return type for the predictUpcomingFinancialEvents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictUpcomingFinancialEventsInputSchema = z.object({
  financialData: z.string().describe('Past financial data in a text format, such as a CSV or list of transactions.'),
});
export type PredictUpcomingFinancialEventsInput = z.infer<typeof PredictUpcomingFinancialEventsInputSchema>;

const PredictUpcomingFinancialEventsOutputSchema = z.object({
  predictedEvents: z.string().describe('A list of predicted upcoming financial events with descriptions and estimated dates.'),
});
export type PredictUpcomingFinancialEventsOutput = z.infer<typeof PredictUpcomingFinancialEventsOutputSchema>;

export async function predictUpcomingFinancialEvents(
  input: PredictUpcomingFinancialEventsInput
): Promise<PredictUpcomingFinancialEventsOutput> {
  return predictUpcomingFinancialEventsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictUpcomingFinancialEventsPrompt',
  input: {schema: PredictUpcomingFinancialEventsInputSchema},
  output: {schema: PredictUpcomingFinancialEventsOutputSchema},
  prompt: `You are a financial planning assistant. Based on the past financial data, predict upcoming financial events that the user should be aware of. Include estimated dates.  Format the output as a list of events.

Past Financial Data:
{{{financialData}}}`,
});

const predictUpcomingFinancialEventsFlow = ai.defineFlow(
  {
    name: 'predictUpcomingFinancialEventsFlow',
    inputSchema: PredictUpcomingFinancialEventsInputSchema,
    outputSchema: PredictUpcomingFinancialEventsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
