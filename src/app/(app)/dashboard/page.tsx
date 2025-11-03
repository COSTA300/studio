"use client";

import { PageHeader } from "@/components/page-header";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FinancialTransaction as Transaction } from "@/lib/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const transactionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, `users/${user.uid}/financialTransactions`),
      orderBy("transactionDate", "desc")
    );
  }, [firestore, user]);
  
  const { data: transactions } = useCollection<Transaction>(transactionsQuery);

  const recentTransactionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
        collection(firestore, `users/${user.uid}/financialTransactions`),
        orderBy("transactionDate", "desc"),
        limit(5)
    );
  }, [firestore, user]);
  const { data: recentTransactions } = useCollection<Transaction>(recentTransactionsQuery);


  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Here's a summary of your financial health."
      />
      <div className="space-y-8">
        <StatsCards transactions={transactions} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <OverviewChart transactions={transactions} />
          </div>
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>A list of your most recent transactions.</CardDescription>
              </CardHeader>
              <CardContent>
                {recentTransactions && recentTransactions.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentTransactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell>
                            <div className="font-medium">{transaction.description}</div>
                            <div className="text-sm text-muted-foreground">{format(transaction.transactionDate.toDate(), 'MMM d, yyyy')}</div>
                          </TableCell>
                          <TableCell className={`text-right font-medium ${transaction.transactionType === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                            {transaction.transactionType === 'income' ? '+' : '-'}R{transaction.amount.toFixed(2)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center text-muted-foreground py-12">No recent transactions.</div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
