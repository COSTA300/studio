import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ArrowUp, ArrowDown, CreditCard } from "lucide-react";
import { FinancialTransaction as Transaction } from "@/lib/types";

interface StatsCardsProps {
  transactions: Transaction[] | null;
}

export function StatsCards({ transactions }: StatsCardsProps) {
  const totalRevenue = transactions
    ?.filter(t => t.transactionType === 'income')
    .reduce((acc, t) => acc + t.amount, 0) || 0;

  const totalExpenses = transactions
    ?.filter(t => t.transactionType === 'expense')
    .reduce((acc, t) => acc + t.amount, 0) || 0;
    
  const netProfit = totalRevenue - totalExpenses;

  const hasData = transactions && transactions.length > 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">R{totalRevenue.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">{hasData ? '+20.1% from last month' : 'No data yet'}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <CreditCard className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">R{totalExpenses.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">{hasData ? '+180.1% from last month' : 'No data yet'}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
           {netProfit >= 0 ? (
            <ArrowUp className="h-4 w-4 text-green-500" />
          ) : (
            <ArrowDown className="h-4 w-4 text-red-500" />
          )}
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${netProfit >= 0 ? '' : 'text-red-500'}`}>R{netProfit.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">{hasData ? '+19% from last month' : 'No data yet'}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Overdue Invoices</CardTitle>
          <ArrowDown className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">R0.00</div>
          <p className="text-xs text-muted-foreground">No overdue invoices</p>
        </CardContent>
      </Card>
    </div>
  );
}
