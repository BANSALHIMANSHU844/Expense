'use client'

import { useState, useMemo } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Expense } from '@/lib/db'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ExpensesDataTable } from './ExpensesDataTable'
import { expenseCategories } from '@/lib/constants'
import { Card, CardContent } from '../ui/card'
import { Skeleton } from '../ui/skeleton'

export function ExpensesClient() {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortDescriptor, setSortDescriptor] = useState<{
    column: keyof Expense
    direction: 'asc' | 'desc'
  }>({ column: 'txnDate', direction: 'desc' })

  const expenses = useLiveQuery(() => db.expenses.toArray(), [])

  const filteredAndSortedExpenses = useMemo(() => {
    if (!expenses) return []

    let filtered = expenses

    // Filter by category
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(
        (expense) => expense.category === categoryFilter
      )
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((expense) =>
        expense.merchant.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Sort
    return [...filtered].sort((a, b) => {
      const aValue = a[sortDescriptor.column]
      const bValue = b[sortDescriptor.column]
      let cmp = 0;
      if (aValue > bValue) cmp = 1
      if (aValue < bValue) cmp = -1
      
      return sortDescriptor.direction === 'desc' ? -cmp : cmp
    })
  }, [expenses, searchTerm, categoryFilter, sortDescriptor])

  if (!expenses) {
     return (
        <div className="space-y-4">
            <div className="flex gap-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-48" />
            </div>
            <Skeleton className="h-[600px] w-full" />
        </div>
     )
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Filter by merchant..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="max-w-sm"
            />
            <Select
              value={categoryFilter}
              onValueChange={setCategoryFilter}
            >
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {expenseCategories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <ExpensesDataTable
            expenses={filteredAndSortedExpenses}
            sortDescriptor={sortDescriptor}
            setSortDescriptor={setSortDescriptor}
          />
        </div>
      </CardContent>
    </Card>
  )
}
