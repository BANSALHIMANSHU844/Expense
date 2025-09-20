'use client';

import { useState } from 'react';
import { Wand2, Loader2, Clipboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { smartParseExpense } from '@/app/actions';
import type { AddExpenseFormValues } from '../AddExpenseSheet';

interface SmartAddCardProps {
  onSmartAdd: (values: Partial<AddExpenseFormValues>) => void;
}

export function SmartAddCard({ onSmartAdd }: SmartAddCardProps) {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
    } catch (err) {
      toast({
        variant: 'destructive',
        title: 'Failed to paste',
        description: 'Could not read text from clipboard. Please paste manually.',
      });
    }
  };

  const handleParse = async () => {
    if (!text.trim()) {
      toast({
        variant: 'destructive',
        title: 'No text to parse',
        description: 'Please enter or paste some transaction text.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await smartParseExpense(text);
      toast({
        title: 'Text parsed successfully!',
        description: 'Review the details and save your expense.',
      });
      
      const formValues: Partial<AddExpenseFormValues> = {
        amount: result.amount,
        merchant: result.merchant,
        txnDate: result.date ? new Date(result.date) : new Date(),
        category: result.suggestedCategory,
        mode: result.mode,
      };

      onSmartAdd(formValues);
      setText('');

    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Parsing failed',
        description: error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Smart Add</CardTitle>
        <CardDescription>
          Paste an SMS, email, or any transaction text to add an expense quickly.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g., UPI txn of ₹500 to Zomato..."
          className="min-h-[120px] font-code"
        />
        <div className="flex flex-col sm:flex-row gap-2">
          <Button onClick={handlePaste} variant="outline" className="flex-1">
            <Clipboard className="mr-2" />
            Paste from Clipboard
          </Button>
          <Button onClick={handleParse} disabled={isLoading} className="flex-1">
            {isLoading ? (
              <Loader2 className="mr-2 animate-spin" />
            ) : (
              <Wand2 className="mr-2" />
            )}
            Parse Text
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
