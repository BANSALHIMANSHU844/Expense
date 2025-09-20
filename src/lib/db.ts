import type { Table } from 'dexie';
import Dexie from 'dexie';

export interface Expense {
  id?: number;
  createdAt: Date;
  txnDate: Date;
  amount: number;
  currency: 'INR';
  merchant: string;
  category: string;
  mode: string;
  notes?: string;
  source: 'share' | 'ocr' | 'manual' | 'paste';
  rawText?: string;
}

export interface Budget {
  id?: number;
  monthKey: string; // YYYY-MM
  category: string;
  limitAmount: number;
}

export class ExpenseTrackerDB extends Dexie {
  expenses!: Table<Expense, number>;
  budgets!: Table<Budget, number>;

  constructor() {
    super('ExpenseTrackerDB');
    this.version(1).stores({
      expenses: '++id, createdAt, txnDate, category, merchant, mode',
      budgets: '++id, &[monthKey+category]',
    });
  }
}

export const db = new ExpenseTrackerDB();
