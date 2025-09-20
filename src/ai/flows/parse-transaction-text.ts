'use server';

/**
 * @fileOverview Parses transaction text to extract expense details.
 *
 * - parseTransactionText - A function that parses transaction text and returns expense details.
 * - ParseTransactionTextInput - The input type for the parseTransactionText function.
 * - ParseTransactionTextOutput - The return type for the parseTransactionText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ParseTransactionTextInputSchema = z.object({
  text: z.string().describe('The transaction text to parse.'),
});

export type ParseTransactionTextInput = z.infer<typeof ParseTransactionTextInputSchema>;

const ParseTransactionTextOutputSchema = z.object({
  amount: z.number().optional().describe('The transaction amount.'),
  currency: z.string().optional().describe('The currency of the transaction (e.g., INR).'),
  date: z.string().optional().describe('The transaction date (YYYY-MM-DD).'),
  merchant: z.string().optional().describe('The merchant involved in the transaction.'),
  mode: z.string().optional().describe('The payment mode used (e.g., UPI, card, cash).'),
  category: z.string().optional().describe('The category of the expense.'),
});

export type ParseTransactionTextOutput = z.infer<typeof ParseTransactionTextOutputSchema>;

export async function parseTransactionText(input: ParseTransactionTextInput): Promise<ParseTransactionTextOutput> {
  return parseTransactionTextFlow(input);
}

const parseTransactionTextPrompt = ai.definePrompt({
  name: 'parseTransactionTextPrompt',
  input: {schema: ParseTransactionTextInputSchema},
  output: {schema: ParseTransactionTextOutputSchema},
  prompt: `You are an expert in parsing transaction texts, especially for Indian transactions.

  Extract the following information from the transaction text:
  - amount (in INR)
  - date (YYYY-MM-DD)
  - merchant
  - mode (UPI, card, cash, etc.)
  - category

  Transaction Text: {{{text}}}

  If any information is not present, leave the field blank.
  Consider the following patterns when extracting the details:
  - Amount: /(₹|Rs\.?|INR)\s?([0-9]{1,3}(,[0-9]{2})*(,[0-9]{3})*(\\.?[0-9]{1,2})?|[0-9]+(\\.?[0-9]{1,2})?)/
  - UPI: /(UPI|VPA).*(txn|payment).*?(₹|Rs\.?|INR)\s?[0-9,\\.]+.*(to|from)\s([A-Za-z0-9.\\-\_ ]+)/
  - Card: /(ending|xx|XXXX)\s?\d{2,4}/
  - Date: dd-mm-yyyy | dd/mm/yyyy | dd mmm yyyy | ISO; normalize to YYYY-MM-DD

  Return the output in JSON format.
  Ensure that the amount is a number and the date is in YYYY-MM-DD format.
  `,
});

const parseTransactionTextFlow = ai.defineFlow(
  {
    name: 'parseTransactionTextFlow',
    inputSchema: ParseTransactionTextInputSchema,
    outputSchema: ParseTransactionTextOutputSchema,
  },
  async input => {
    const {output} = await parseTransactionTextPrompt(input);
    return output!;
  }
);
