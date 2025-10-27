"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Invoice } from "@/lib/types";
import { PlusCircle } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const invoices: Invoice[] = [
  { id: '1', invoiceNumber: 'INV-001', clientName: 'Creative Inc.', clientEmail: 'contact@creative.inc', issueDate: '2023-10-15', dueDate: '2023-11-14', status: 'Paid', amount: 2500 },
  { id: '2', invoiceNumber: 'INV-002', clientName: 'Innovate LLC', clientEmail: 'accounts@innovate.llc', issueDate: '2023-10-20', dueDate: '2023-11-19', status: 'Due', amount: 1500 },
  { id: '3', invoiceNumber: 'INV-003', clientName: 'Tech Solutions', clientEmail: 'billing@tech.solutions', issueDate: '2023-09-01', dueDate: '2023-10-01', status: 'Overdue', amount: 3500 },
  { id: '4', invoiceNumber: 'INV-004', clientName: 'Marketing Co.', clientEmail: 'payments@marketing.co', issueDate: '2023-11-01', dueDate: '2023-12-01', status: 'Due', amount: 800 },
];

export default function InvoicingPage() {
  const { toast } = useToast();

  const handleCreateInvoice = () => {
    toast({ title: "Action not implemented", description: "Invoice creation form would appear here." });
  };

  return (
    <div>
      <PageHeader
        title="Invoicing"
        description="Create and manage your client invoices."
      >
        <Button onClick={handleCreateInvoice}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Invoice
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Invoice List</CardTitle>
          <CardDescription>A list of all your invoices.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                  <TableCell>{invoice.clientName}</TableCell>
                  <TableCell>{format(new Date(invoice.dueDate), 'MMM d, yyyy')}</TableCell>
                  <TableCell>
                    <Badge variant={
                      invoice.status === 'Paid' ? 'secondary' : 
                      invoice.status === 'Overdue' ? 'destructive' : 'default'
                    }
                    className={cn(
                      invoice.status === 'Paid' && 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-400',
                      invoice.status === 'Due' && 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-400',
                    )}
                    >
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">${invoice.amount.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
