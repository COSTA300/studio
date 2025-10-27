import { PageHeader } from "@/components/page-header";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Transaction } from "@/lib/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

const recentTransactions: Transaction[] = [
  { id: '1', date: new Date().toISOString(), description: 'Monthly Salary', category: 'Salary', amount: 5000, type: 'income' },
  { id: '2', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), description: 'Grocery Shopping', category: 'Groceries', amount: 150.75, type: 'expense' },
  { id: '3', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), description: 'Electric Bill', category: 'Utilities', amount: 75.20, type: 'expense' },
  { id: '4', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), description: 'Freelance Project', category: 'Freelance', amount: 1200, type: 'income' },
  { id: '5', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), description: 'Dinner with friends', category: 'Entertainment', amount: 80.00, type: 'expense' },
];

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Here's a summary of your financial health."
      />
      <div className="space-y-8">
        <StatsCards />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <OverviewChart />
          </div>
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>A list of your most recent transactions.</CardDescription>
              </CardHeader>
              <CardContent>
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
                          <div className="text-sm text-muted-foreground">{format(new Date(transaction.date), 'MMM d, yyyy')}</div>
                        </TableCell>
                        <TableCell className={`text-right font-medium ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                          {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
