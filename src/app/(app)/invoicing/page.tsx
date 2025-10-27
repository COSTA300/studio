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

const invoices: Invoice[] = [];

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
          {invoices.length > 0 ? (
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
                    <TableCell className="text-right font-medium">R{invoice.amount.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
             <div className="text-center text-muted-foreground py-12">You haven't created any invoices yet.</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
