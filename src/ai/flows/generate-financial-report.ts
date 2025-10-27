'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating financial reports using AI.
 *
 * The flow takes financial data as input and returns a comprehensive financial report with insights and predictions.
 *
 * @fileOverview
 * - generateFinancialReport - A function that generates a financial report.
 * - FinancialReportInput - The input type for the generateFinancialReport function.
 * - FinancialReportOutput - The output type for the generateFinancialReport function.
 */

import {ai} from '@/ai/genkit';
import {predictUpcomingFinancialEvents} from '@/ai/flows/predict-upcoming-financial-events';
import {z} from 'genkit';

const FinancialReportInputSchema = z.object({
  financialData: z.string().describe('Financial data in JSON format, including income, expenses, and transactions.'),
  reportType: z.string().describe('The type of financial report to generate (e.g., profit & loss, cash flow).'),
  version: z.string().optional().describe('Version type, either "enterprise" or "personal-analytics"'),
});
export type FinancialReportInput = z.infer<typeof FinancialReportInputSchema>;

const FinancialReportOutputSchema = z.object({
  reportTitle: z.string().describe('The title of the financial report.'),
  reportSummary: z.string().describe('A summary of the financial report, including key insights.'),
  reportDetails: z.string().describe('Detailed information within the financial report.'),
  predictions: z.string().optional().describe('Upcoming financial events'),
});
export type FinancialReportOutput = z.infer<typeof FinancialReportOutputSchema>;

export async function generateFinancialReport(input: FinancialReportInput): Promise<FinancialReportOutput> {
  return generateFinancialReportFlow(input);
}

const financialReportPrompt = ai.definePrompt({
  name: 'financialReportPrompt',
  input: {schema: FinancialReportInputSchema},
  output: {schema: FinancialReportOutputSchema},
  prompt: `You are an expert financial analyst. Generate a comprehensive financial report based on the provided data.

  Report Type: {{{reportType}}}
  Financial Data: {{{financialData}}}
  
  Analyze the financial data and provide a detailed report, including a summary of key insights, important metrics, and any notable trends. If the version is enterprise, call the predictUpcomingFinancialEvents to generate a prediction.

  The title of the report should be short.
  The report summary should provide key insights such as the overall profitability, cash flow, and financial stability of the business.
  The report details section should elaborate on the findings from the financial data, including revenue, expenses, profits, and cash flow.
  
  Follow the output schema format strictly.
`,
  tools: [predictUpcomingFinancialEvents],
});

const generateFinancialReportFlow = ai.defineFlow(
  {
    name: 'generateFinancialReportFlow',
    inputSchema: FinancialReportInputSchema,
    outputSchema: FinancialReportOutputSchema,
  },
  async input => {
    const {output} = await financialReportPrompt(input);
    return output!;
  }
);
