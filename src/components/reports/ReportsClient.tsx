'use client'

import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Line,
} from 'recharts'
import { subMonths, format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns'
import { Skeleton } from '../ui/skeleton'

export function ReportsClient() {
  const sixMonthsAgo = startOfMonth(subMonths(new Date(), 5))
  const expenses = useLiveQuery(
    () => db.expenses.where('txnDate').aboveOrEqual(sixMonthsAgo).toArray(),
    []
  )

  const monthlyData = expenses
  ? Array.from({ length: 6 }, (_, i) => {
      const date = subMonths(new Date(), i)
      const monthKey = format(date, 'yyyy-MM')
      const monthName = format(date, 'MMM')
      const start = startOfMonth(date)
      const end = endOfMonth(date)

      const total = expenses
        .filter((e) => e.txnDate >= start && e.txnDate <= end)
        .reduce((sum, e) => sum + e.amount, 0)

      return { name: monthName, total }
    }).reverse()
  : []

  if (!expenses) {
    return <Skeleton className="h-[400px] w-full" />
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Monthly Spending Trend</CardTitle>
          <CardDescription>
            Your total expenses over the last 6 months.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={monthlyData}
                margin={{
                  top: 5,
                  right: 20,
                  left: -10,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis
                  tickFormatter={(value) =>
                    `₹${(value / 1000).toFixed(0)}k`
                  }
                />
                <Tooltip
                  formatter={(value: number) => [
                    `₹${value.toLocaleString('en-IN')}`,
                    'Total',
                  ]}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
