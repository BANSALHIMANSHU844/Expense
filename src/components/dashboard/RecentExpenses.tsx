'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Expense } from '@/lib/db';
import { categoryMap } from '@/lib/constants';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';
import Link from 'next/link';
import { Button } from '../ui/button';

interface RecentExpensesProps {
  expenses: Expense[];
}

export function RecentExpenses({ expenses }: RecentExpensesProps) {
  const recentExpenses = expenses.slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Recent Expenses</CardTitle>
            <CardDescription>
            Your last 5 transactions this month.
            </CardDescription>
        </div>
        <Link href="/expenses" passHref>
          <Button variant="outline" size="sm">View All</Button>
        </Link>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Merchant</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="hidden sm:table-cell">Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentExpenses.length > 0 ? (
              recentExpenses.map((expense) => {
                const category = categoryMap.get(expense.category);
                return (
                  <TableRow key={expense.id}>
                    <TableCell>
                      <div className="font-medium">{expense.merchant}</div>
                      <div className="text-sm text-muted-foreground md:hidden">
                        {format(expense.txnDate, 'MMM d, yyyy')}
                      </div>
                    </TableCell>
                    <TableCell>
                      {category ? (
                         <Badge variant="outline" className="flex items-center gap-2 w-fit">
                            <span className={cn("h-2 w-2 rounded-full", category.color)}></span>
                            {category.label}
                        </Badge>
                      ) : (
                        <Badge variant="secondary">{expense.category}</Badge>
                      )}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {format(expense.txnDate, 'MMM d, yyyy')}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      ₹{expense.amount.toLocaleString('en-IN')}
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  No expenses recorded this month.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
