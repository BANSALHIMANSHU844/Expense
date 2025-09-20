import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-expense-category.ts';
import '@/ai/flows/parse-transaction-text.ts';