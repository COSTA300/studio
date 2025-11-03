"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { FinancialTransaction as Transaction } from "@/lib/types";
import { Download, PlusCircle, Upload } from "lucide-react";
import { format } from "date-fns";
import { useVersion } from "@/lib/hooks/use-version.tsx";
import { useToast } from "@/hooks/use-toast";
import { AddTransactionDialog } from "@/components/transactions/add-transaction-dialog";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

export default function TransactionsPage() {
  const { isEnterprise } = useVersion();
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const transactionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, `users/${user.uid}/financialTransactions`),
      orderBy("transactionDate", "desc")
    );
  }, [firestore, user]);

  const { data: transactions, isLoading } = useCollection<Transaction>(transactionsQuery);

  const handleDownload = () => {
    if (isEnterprise) {
      toast({ title: "Downloading Data", description: "Your transaction data is being prepared for download." });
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

  const renderSkeleton = () => (
    <TableRow>
      <TableCell><Skeleton className="h-5 w-32" /></TableCell>
      <TableCell><Skeleton className="h-5 w-20" /></TableCell>
      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
      <TableCell className="text-right"><Skeleton className="h-5 w-16" /></TableCell>
    </TableRow>
  );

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
              {isLoading && (
                <>
                  {renderSkeleton()}
                  {renderSkeleton()}
                  {renderSkeleton()}
                </>
              )}
              {!isLoading && transactions && transactions.length > 0 ? (
                transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium">{transaction.description}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{transaction.categoryId}</Badge>
                    </TableCell>
                    <TableCell>{format(transaction.transactionDate.toDate(), 'MMM d, yyyy')}</TableCell>
                    <TableCell className={`text-right font-medium ${
                        transaction.transactionType === 'income' ? 'text-green-600' : 
                        transaction.transactionType === 'expense' ? 'text-red-600' : ''
                      }`}>
                      {transaction.transactionType === 'income' ? '+' : transaction.transactionType === 'expense' ? '-' : ''}R{transaction.amount.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))
              ) : null}
              {!isLoading && (!transactions || transactions.length === 0) && (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No transactions recorded yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
