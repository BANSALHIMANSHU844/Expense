'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { db, type Expense } from '@/lib/db'
import { useToast } from '@/hooks/use-toast'
import { Upload, Download, Loader2 } from 'lucide-react'
import { Input } from '../ui/input'
import { Label } from '../ui/label'

export function SettingsClient() {
  const { toast } = useToast()
  const [isExporting, setIsExporting] = useState(false)
  const [isImporting, setIsImporting] = useState(false)

  const handleExport = async () => {
    setIsExporting(true)
    try {
      const allExpenses = await db.expenses.toArray()
      const allBudgets = await db.budgets.toArray()
      const data = {
        expenses: allExpenses,
        budgets: allBudgets
      }
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `expensetracker-backup-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      toast({ title: 'Export successful!' })
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Export failed',
        description: 'Could not export your data.',
      })
    } finally {
        setIsExporting(false)
    }
  }

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsImporting(true)
    const reader = new FileReader()
    reader.onload = async (e) => {
      try {
        const text = e.target?.result
        if (typeof text !== 'string') throw new Error('Invalid file format')
        
        const data = JSON.parse(text)
        if (!data.expenses || !data.budgets) throw new Error("Invalid backup file structure.")

        // Basic validation
        const expenses: Expense[] = data.expenses.map((exp: any) => ({...exp, txnDate: new Date(exp.txnDate), createdAt: new Date(exp.createdAt)}));
        
        if (confirm(`This will import ${expenses.length} expenses and ${data.budgets.length} budgets. Duplicates might be created. Continue?`)) {
            await db.transaction('rw', db.expenses, db.budgets, async () => {
                await db.expenses.bulkAdd(expenses)
                await db.budgets.bulkAdd(data.budgets)
            })
            toast({ title: 'Import successful!' })
        }
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Import failed',
          description: error instanceof Error ? error.message : "Could not import data from the file.",
        })
      } finally {
        setIsImporting(false)
        event.target.value = '' // Reset file input
      }
    }
    reader.readAsText(file)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Management</CardTitle>
        <CardDescription>
          Export your data for backup or import it to a new device.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={handleExport} disabled={isExporting} className="w-full">
              {isExporting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Download className="mr-2 h-4 w-4" />}
              Export Data (JSON)
            </Button>
             <Button asChild variant="outline" className="w-full">
                <Label htmlFor="import-file" className="cursor-pointer">
                    {isImporting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Upload className="mr-2 h-4 w-4" />}
                    Import Data (JSON)
                    <Input id="import-file" type="file" accept=".json" className="hidden" onChange={handleImport} disabled={isImporting} />
                </Label>
            </Button>
        </div>
        <p className="text-xs text-muted-foreground">
            All data is processed and stored locally in your browser. No data ever leaves your device unless you export it.
        </p>
      </CardContent>
    </Card>
  )
}
