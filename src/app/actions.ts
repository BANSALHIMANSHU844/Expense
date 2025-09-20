'use server';

import { parseTransactionText } from '@/ai/flows/parse-transaction-text';
import { suggestExpenseCategory } from '@/ai/flows/suggest-expense-category';
import type { ParseTransactionTextOutput } from '@/ai/flows/parse-transaction-text';
import { expenseCategories } from '@/lib/constants';

export type SmartParseResult = ParseTransactionTextOutput & { suggestedCategory?: string };

export async function smartParseExpense(text: string): Promise<SmartParseResult> {
  if (!text) {
    throw new Error('Input text cannot be empty.');
  }
  try {
    const parsedData = await parseTransactionText({ text });
    
    if (parsedData.merchant) {
      const categorySuggestion = await suggestExpenseCategory({
        merchant: parsedData.merchant,
        transactionDescription: text,
      });

      if (categorySuggestion.confidence > 0.4) {
         const lowerCaseSuggestion = categorySuggestion.category.toLowerCase();
         // A more flexible mapping from AI output to our categories.
         // Check if suggestion includes our category value (e.g., "food") 
         // OR if suggestion is included in our category label (e.g., "Food & Dining")
         const foundCategory = expenseCategories.find(c => 
            lowerCaseSuggestion.includes(c.value) || 
            c.label.toLowerCase().includes(lowerCaseSuggestion)
         );
         if (foundCategory) {
            return { ...parsedData, suggestedCategory: foundCategory.value };
         }
      }
    }
    
    return parsedData;

  } catch (error) {
    console.error('Error in smartParseExpense:', error);
    throw new Error('Failed to parse expense text with AI.');
  }
}
