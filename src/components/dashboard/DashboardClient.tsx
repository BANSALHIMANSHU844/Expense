'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { DashboardStats } from './DashboardStats';
import { RecentExpenses } from './RecentExpenses';
import { CategoryChart } from './CategoryChart';
import { subMonths, startOfMonth, endOfMonth } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function DashboardClient() {
  const now = new Date();
  const startOfCurrentMonth = startOfMonth(now);
  const startOfLastMonth = startOfMonth(subMonths(now, 1));
  const endOfLastMonth = endOfMonth(subMonths(now, 1));

  const expenses = useLiveQuery(() => 
    db.expenses.where('txnDate').aboveOrEqual(startOfLastMonth).reverse().toArray()
  , []);

  if (!expenses) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-32 rounded-lg" />
            <Skeleton className="h-32 rounded-lg" />
            <Skeleton className="h-32 rounded-lg" />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
           <Skeleton className="h-80 rounded-lg"/>
           <Skeleton className="h-80 rounded-lg"/>
        </div>
        <div>
          <Skeleton className="h-96 rounded-lg"/>
        </div>
      </div>
    )
  }

  const currentMonthExpenses = expenses.filter(e => e.txnDate >= startOfCurrentMonth);
  const lastMonthExpenses = expenses.filter(e => e.txnDate >= startOfLastMonth && e.txnDate <= endOfLastMonth);

  return (
    <div className="space-y-6">
      <DashboardStats currentMonthExpenses={currentMonthExpenses} lastMonthExpenses={lastMonthExpenses} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="lg:col-span-1">
           <RecentExpenses expenses={currentMonthExpenses.slice(0, 5)} />
        </div>
        <div className="lg:col-span-1">
          <CategoryChart expenses={currentMonthExpenses} />
        </div>
      </div>
      
      <RecentExpenses expenses={currentMonthExpenses} title="All Recent Expenses" description="All your transactions this month."/>

    </div>
  );
}
