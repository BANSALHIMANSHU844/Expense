import { CreditCard, Utensils, Home, ShoppingCart, Bus, Film, HeartPulse, Shirt, Briefcase, Gift, FileText, PiggyBank } from 'lucide-react';

export const expenseCategories = [
  { value: 'food', label: 'Food & Dining', icon: Utensils, color: 'bg-red-500' },
  { value: 'shopping', label: 'Shopping', icon: ShoppingCart, color: 'bg-blue-500' },
  { value: 'housing', label: 'Housing', icon: Home, color: 'bg-yellow-500' },
  { value: 'transport', label: 'Transportation', icon: Bus, color: 'bg-green-500' },
  { value: 'entertainment', label: 'Entertainment', icon: Film, color: 'bg-purple-500' },
  { value: 'health', label: 'Health', icon: HeartPulse, color: 'bg-pink-500' },
  { value: 'apparel', label: 'Apparel', icon: Shirt, color: 'bg-indigo-500' },
  { value: 'work', label: 'Work', icon: Briefcase, color: 'bg-gray-500' },
  { value: 'gifts', label: 'Gifts', icon: Gift, color: 'bg-rose-500' },
  { value: 'bills', label: 'Bills & Utilities', icon: FileText, color: 'bg-cyan-500' },
  { value: 'investments', label: 'Investments', icon: PiggyBank, color: 'bg-emerald-500' },
  { value: 'other', label: 'Other', icon: CreditCard, color: 'bg-slate-400' },
] as const;

export type ExpenseCategory = typeof expenseCategories[number]['value'];

export const categoryMap = new Map(expenseCategories.map(c => [c.value, c]));

export const paymentModes = [
  { value: 'upi', label: 'UPI' },
  { value: 'card', label: 'Card' },
  { value: 'cash', label: 'Cash' },
  { value: 'netbanking', label: 'Net Banking' },
  { value: 'other', label: 'Other' },
] as const;
