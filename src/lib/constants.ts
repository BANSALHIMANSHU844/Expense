import { CreditCard, Utensils, Home, ShoppingCart, Bus, Film, HeartPulse, Shirt, Briefcase, Gift, FileText, PiggyBank } from 'lucide-react';

export const expenseCategories = [
  { value: 'food', label: 'Food & Dining', icon: Utensils, color: 'bg-[#FD6A6A]', colorHex: '#FD6A6A' },
  { value: 'shopping', label: 'Shopping', icon: ShoppingCart, color: 'bg-[#6A82FD]', colorHex: '#6A82FD' },
  { value: 'housing', label: 'Housing', icon: Home, color: 'bg-[#FDD86A]', colorHex: '#FDD86A' },
  { value: 'transport', label: 'Transportation', icon: Bus, color: 'bg-[#6AFDA2]', colorHex: '#6AFDA2' },
  { value: 'entertainment', label: 'Entertainment', icon: Film, color: 'bg-[#C56AFD]', colorHex: '#C56AFD' },
  { value: 'health', label: 'Health', icon: HeartPulse, color: 'bg-[#FD6AC5]', colorHex: '#FD6AC5' },
  { value: 'apparel', label: 'Apparel', icon: Shirt, color: 'bg-[#6ACAFD]', colorHex: '#6ACAFD' },
  { value: 'work', label: 'Work', icon: Briefcase, color: 'bg-[#BDBDBD]', colorHex: '#BDBDBD' },
  { value: 'gifts', label: 'Gifts', icon: Gift, color: 'bg-[#FD9F6A]', colorHex: '#FD9F6A' },
  { value: 'bills', label: 'Bills & Utilities', icon: FileText, color: 'bg-[#6AFDD8]', colorHex: '#6AFDD8' },
  { value: 'investments', label: 'Investments', icon: PiggyBank, color: 'bg-[#9FFD6A]', colorHex: '#9FFD6A' },
  { value: 'other', label: 'Other', icon: CreditCard, color: 'bg-[#A9A9A9]', colorHex: '#A9A9A9' },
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
