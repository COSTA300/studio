'use server';

/**
 * @fileOverview A guiding chatbot for the Khalisonga Financials app.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The output type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const ChatInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional(),
  message: z.string().describe('The user\'s message to the chatbot.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export const ChatOutputSchema = z.string().describe("The chatbot's response.");
export type ChatOutput = z.infer<typeof ChatOutputSchema>;


export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async ({history, message}) => {
    const prompt = `You are a friendly and helpful chatbot for an application called "Khalisonga Financials".
Your goal is to guide users on how to use the application.

The application has the following sections:
- **Dashboard**: Shows a summary of financial health, including stats cards and an overview chart.
- **Transactions**: Lists all income, expenses, and transfers. Users can add new transactions and, on the Enterprise plan, import/download transaction data.
- **Invoicing**: Allows users to create and manage client invoices. It lists all invoices with their status (Paid, Due, Overdue).
- **AI Assistant**: An Enterprise feature where users can generate detailed financial reports (Profit & Loss, Cash Flow, Balance Sheet) using AI.
- **Settings**: Users can manage their profile, business information, and subscription plan (Personal or Enterprise).

Keep your answers concise and directly related to the Khalisenta Financials app. If you don't know the answer, say "I'm not sure how to help with that, but I can answer questions about using Khalisonga Financials."

Here is the conversation history:
${history?.map(m => `${m.role}: ${m.content}`).join('\n')}

Now, answer the following user message.
`;

    const {output} = await ai.generate({
      prompt,
      history: history,
      input: message,
    });
    return output!;
  }
);
