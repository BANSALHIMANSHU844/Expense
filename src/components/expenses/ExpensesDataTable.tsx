'use client'

import type { Dispatch, SetStateAction } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { ArrowUpDown } from 'lucide-react'
import type { Expense } from '@/lib/db'
import { categoryMap } from '@/lib/constants'
import { format } from 'date-fns'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ExpensesDataTableProps {
  expenses: Expense[]
  sortDescriptor: { column: keyof Expense; direction: 'asc' | 'desc' }
  setSortDescriptor: Dispatch<
    SetStateAction<{ column: keyof Expense; direction: 'asc' | 'desc' }>
  >
}

export function ExpensesDataTable({
  expenses,
  sortDescriptor,
  setSortDescriptor,
}: ExpensesDataTableProps) {
  const handleSort = (column: keyof Expense) => {
    const isAsc =
      sortDescriptor.column === column && sortDescriptor.direction === 'asc'
    setSortDescriptor({ column, direction: isAsc ? 'desc' : 'asc' })
  }

  const renderSortArrow = (column: keyof Expense) => {
    if (sortDescriptor.column !== column) {
      return <ArrowUpDown className="ml-2 h-4 w-4" />
    }
    return sortDescriptor.direction === 'asc' ? (
      <ArrowUpDown className="ml-2 h-4 w-4" /> // Would be ArrowUp if I had it
    ) : (
      <ArrowUpDown className="ml-2 h-4 w-4" /> // Would be ArrowDown if I had it
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <Button variant="ghost" onClick={() => handleSort('merchant')}>
                Merchant
                {renderSortArrow('merchant')}
              </Button>
            </TableHead>
            <TableHead>
              <Button variant="ghost" onClick={() => handleSort('category')}>
                Category
                {renderSortArrow('category')}
              </Button>
            </TableHead>
            <TableHead className="hidden md:table-cell">
              <Button variant="ghost" onClick={() => handleSort('txnDate')}>
                Date
                {renderSortArrow('txnDate')}
              </Button>
            </TableHead>
            <TableHead className="text-right">
              <Button variant="ghost" onClick={() => handleSort('amount')}>
                Amount
                {renderSortArrow('amount')}
              </Button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {expenses.length ? (
            expenses.map((expense) => {
              const category = categoryMap.get(expense.category)
              return (
                <TableRow key={expense.id}>
                  <TableCell className="font-medium">{expense.merchant}</TableCell>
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
                  <TableCell className="hidden md:table-cell">
                    {format(expense.txnDate, 'MMM d, yyyy')}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    ₹{expense.amount.toLocaleString('en-IN')}
                  </TableCell>
                </TableRow>
              )
            })
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="h-24 text-center">
                No results found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
