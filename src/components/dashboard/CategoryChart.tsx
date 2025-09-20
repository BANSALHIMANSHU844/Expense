'use client'

import * as React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Expense } from '@/lib/db'
import { categoryMap, expenseCategories } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface CategoryChartProps {
  expenses: Expense[]
}

const COLORS = expenseCategories.map(c => {
    const colorClass = c.color;
    if (colorClass.includes('red')) return '#ef4444';
    if (colorClass.includes('blue')) return '#3b82f6';
    if (colorClass.includes('yellow')) return '#eab308';
    if (colorClass.includes('green')) return '#22c55e';
    if (colorClass.includes('purple')) return '#a855f7';
    if (colorClass.includes('pink')) return '#ec4899';
    if (colorClass.includes('indigo')) return '#6366f1';
    return '#6b7280';
});

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Category
            </span>
            <span className="font-bold">{data.name}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Amount
            </span>
            <span className="font-bold text-right">₹{data.value.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export function CategoryChart({ expenses }: CategoryChartProps) {
  const data = React.useMemo(() => {
    const categoryTotals = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount
      return acc
    }, {} as Record<string, number>)

    return Object.entries(categoryTotals).map(([category, total]) => ({
      name: categoryMap.get(category)?.label || 'Other',
      value: total,
    })).sort((a, b) => b.value - a.value);
  }, [expenses])

  if (data.length === 0) {
    return (
       <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle>Category Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
            <p className="text-muted-foreground">No expenses this month to show.</p>
        </CardContent>
       </Card>
    )
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Category Breakdown</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow pb-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius="80%"
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[expenseCategories.findIndex(c => c.label === entry.name) % COLORS.length]} />
              ))}
            </Pie>
            <Legend iconSize={8} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
