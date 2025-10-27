"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { generateFinancialReport, FinancialReportOutput } from "@/ai/flows/generate-financial-report";
import { useVersion } from "@/lib/hooks/use-version.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  reportType: z.string().min(1, "Please select a report type."),
  financialData: z.string().min(10, "Please provide some financial data."),
});

export function ReportGenerator() {
  const [report, setReport] = useState<FinancialReportOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { isEnterprise } = useVersion();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reportType: "profit & loss",
      financialData: "Sample Data:\n- January Income: $5000, Expenses: $3000\n- February Income: $5500, Expenses: $3200\n- March Income: $4800, Expenses: $2800",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setReport(null);
    try {
      const result = await generateFinancialReport({
        ...values,
        version: isEnterprise ? "enterprise" : "personal-analytics",
      });
      setReport(result);
    } catch (error) {
      console.error("Error generating report:", error);
      toast({
        variant: "destructive",
        title: "Error Generating Report",
        description: "There was an issue with the AI service. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle>Generate New Report</CardTitle>
          <CardDescription>Select a report type and provide your data.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="reportType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Report Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a report type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="profit & loss">Profit & Loss</SelectItem>
                        <SelectItem value="cash flow">Cash Flow Statement</SelectItem>
                        <SelectItem value="balance sheet">Balance Sheet</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="financialData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Financial Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your financial data here (e.g., CSV, transaction list)."
                        className="min-h-[200px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generate Report
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="min-h-[500px]">
        <CardHeader>
          <CardTitle>Generated Report</CardTitle>
          <CardDescription>Your AI-generated report will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-muted-foreground">Generating your report...</p>
            </div>
          )}
          {report && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-headline">{report.reportTitle}</h3>
              <div className="space-y-2">
                <h4 className="font-semibold">Summary</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{report.reportSummary}</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">Details</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{report.reportDetails}</p>
              </div>
              {report.predictions && (
                 <div className="space-y-2">
                    <h4 className="font-semibold">Predictions</h4>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{report.predictions}</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
