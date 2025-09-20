'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Expense } from '@/lib/db';
import { ArrowDown, ArrowUp, DollarSign, List, TrendingUp } from 'lucide-react';

interface DashboardStatsProps {
  currentMonthExpenses: Expense[];
  lastMonthExpenses: Expense[];
}

export function DashboardStats({ currentMonthExpenses, lastMonthExpenses }: DashboardStatsProps) {
  const currentMonthTotal = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const lastMonthTotal = lastMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

  const percentageChange = lastMonthTotal > 0 
    ? ((currentMonthTotal - lastMonthTotal) / lastMonthTotal) * 100
    : currentMonthTotal > 0 ? 100 : 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">This Month's Spend</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(currentMonthTotal)}</div>
          <p className="text-xs text-muted-foreground">
            Total for the current month
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">vs. Last Month</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold flex items-center">
            {percentageChange !== 0 && (
              percentageChange > 0 
                ? <ArrowUp className="h-6 w-6 text-destructive mr-2" /> 
                : <ArrowDown className="h-6 w-6 text-green-500 mr-2" />
            )}
            {Math.abs(percentageChange).toFixed(1)}%
          </div>
          <p className="text-xs text-muted-foreground">
            {formatCurrency(lastMonthTotal)} spent last month
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Transactions</CardTitle>
          <List className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+{currentMonthExpenses.length}</div>
          <p className="text-xs text-muted-foreground">
            In the current month
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
