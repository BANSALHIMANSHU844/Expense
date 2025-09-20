'use client'

import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Budget, type Expense } from '@/lib/db'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { PlusCircle, Trash2, Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { expenseCategories, categoryMap } from '@/lib/constants'
import { useToast } from '@/hooks/use-toast'
import { format, startOfMonth } from 'date-fns'
import { cn } from '@/lib/utils'

const budgetSchema = z.object({
  category: z.string().min(1, 'Please select a category.'),
  limitAmount: z.coerce.number().positive('Budget must be a positive number.'),
})

export function BudgetsClient() {
  const [isDialogOpen, setDialogOpen] = useState(false)
  const { toast } = useToast()
  
  const monthKey = format(new Date(), 'yyyy-MM')
  const startOfCurrentMonth = startOfMonth(new Date())

  const budgets = useLiveQuery(() => db.budgets.where('monthKey').equals(monthKey).toArray(), [monthKey])
  const expenses = useLiveQuery(() => db.expenses.where('txnDate').aboveOrEqual(startOfCurrentMonth).toArray(), [startOfCurrentMonth])

  const form = useForm<z.infer<typeof budgetSchema>>({
    resolver: zodResolver(budgetSchema),
    defaultValues: {
      category: '',
      limitAmount: undefined,
    },
  })

  async function onSubmit(values: z.infer<typeof budgetSchema>) {
    try {
      await db.budgets.add({
        ...values,
        monthKey,
      })
      toast({ title: 'Budget created successfully!' })
      setDialogOpen(false)
      form.reset()
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Failed to create budget',
        description: 'A budget for this category already exists this month.',
      })
    }
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this budget?')) {
        await db.budgets.delete(id);
        toast({ title: "Budget deleted." });
    }
  }

  const expensesByCategory = expenses?.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount
    return acc
  }, {} as Record<string, number>) || {}

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Monthly Budgets</CardTitle>
            <CardDescription>
              Manage your budgets for {format(new Date(), 'MMMM yyyy')}.
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button><PlusCircle className="mr-2 h-4 w-4" /> New Budget</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create a New Budget</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {expenseCategories.map((cat) => (
                              <SelectItem key={cat.value} value={cat.value} disabled={budgets?.some(b => b.category === cat.value)}>
                                {cat.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="limitAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Budget Amount (₹)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 5000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                    Save Budget
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {budgets && budgets.length > 0 ? (
              budgets.map((budget) => {
                const spent = expensesByCategory[budget.category] || 0
                const progress = Math.min((spent / budget.limitAmount) * 100, 100)
                const category = categoryMap.get(budget.category)
                const isOverBudget = spent > budget.limitAmount

                return (
                  <div key={budget.id} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                        <div className="font-medium flex items-center gap-2">
                           {category && <span className={cn("h-2 w-2 rounded-full", category.color)}></span>}
                           {category?.label || budget.category}
                        </div>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleDelete(budget.id!)}>
                            <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive"/>
                            <span className="sr-only">Delete budget</span>
                        </Button>
                    </div>
                    <Progress value={progress} className={isOverBudget ? '[&>div]:bg-destructive' : ''} />
                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span>₹{spent.toLocaleString('en-IN')} spent</span>
                      <span>Budget: ₹{budget.limitAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                )
              })
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No budgets created for this month.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
