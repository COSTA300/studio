"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Transaction } from "@/lib/types";
import { Download, PlusCircle, Upload } from "lucide-react";
import { format } from "date-fns";
import { useVersion } from "@/lib/hooks/use-version.tsx";
import { useToast } from "@/hooks/use-toast";
import { AddTransactionDialog } from "@/components/transactions/add-transaction-dialog";

const transactions: Transaction[] = [
  { id: '1', date: new Date().toISOString(), description: 'Monthly Salary', category: 'Salary', amount: 5000, type: 'income' },
  { id: '2', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), description: 'Grocery Shopping', category: 'Groceries', amount: 150.75, type: 'expense' },
  { id: '3', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), description: 'Electric Bill', category: 'Utilities', amount: 75.20, type: 'expense' },
  { id: '4', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), description: 'Freelance Project', category: 'Freelance', amount: 1200, type: 'income' },
  { id: '5', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), description: 'Rent Payment', category: 'Rent', amount: 1500, type: 'expense' },
  { id: '6', date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), description: 'Dinner with friends', category: 'Entertainment', amount: 80.00, type: 'expense' },
  { id: '7', date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(), description: 'Savings Transfer', category: 'Transfer', amount: 500, type: 'transfer' },
];

export default function TransactionsPage() {
  const { isEnterprise } = useVersion();
  const { toast } = useToast();

  const handleDownload = () => {
    if (isEnterprise) {
      toast({ title: "Downloading Data", description: "Your transaction data is being prepared for download." });
      // Implement actual download logic here
    } else {
      toast({ variant: "destructive", title: "Upgrade Required", description: "This feature is only available for Enterprise users." });
    }
  };
  
  const handleImport = () => {
     if (isEnterprise) {
      toast({ title: "Import not implemented", description: "This would open a file import dialog." });
    } else {
      toast({ variant: "destructive", title: "Upgrade Required", description: "This feature is only available for Enterprise users." });
    }
  }

  return (
    <div>
      <PageHeader
        title="Transactions"
        description="Manage your income, expenses, and transfers."
      >
        <div className="flex gap-2">
            <Button variant="outline" onClick={handleImport}>
                <Upload className="mr-2 h-4 w-4" />
                Import
            </Button>
            <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Download
            </Button>
            <AddTransactionDialog>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Transaction
              </Button>
            </AddTransactionDialog>
        </div>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>A complete list of your recorded transactions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{transaction.description}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{transaction.category}</Badge>
                  </TableCell>
                  <TableCell>{format(new Date(transaction.date), 'MMM d, yyyy')}</TableCell>
                  <TableCell className={`text-right font-medium ${
                      transaction.type === 'income' ? 'text-green-600' : 
                      transaction.type === 'expense' ? 'text-red-600' : ''
                    }`}>
                    {transaction.type === 'income' ? '+' : transaction.type === 'expense' ? '-' : ''}${transaction.amount.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
