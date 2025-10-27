"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useVersion } from "@/lib/hooks/use-version.tsx";
import { Lightbulb, BarChart2 } from "lucide-react";

const data: { name: string; income: number; expenses: number }[] = [];

function PersonalAdvice() {
    return (
        <div className="flex flex-col items-center justify-center h-[350px] text-center p-4">
            <Lightbulb className="h-10 w-10 text-yellow-400 mb-4" />
            <h4 className="font-semibold text-lg mb-2">Your Financial Tip</h4>
            <p className="text-muted-foreground max-w-sm">
                Start by adding your transactions to see your financial overview and get personalized tips.
            </p>
             <p className="text-xs text-muted-foreground mt-6">
                Upgrade to Enterprise for detailed charts and AI-powered predictions.
            </p>
        </div>
    );
}

function EmptyChartState() {
  return (
    <div className="flex flex-col items-center justify-center h-[350px] text-center p-4">
      <BarChart2 className="h-10 w-10 text-muted-foreground mb-4" />
      <h4 className="font-semibold text-lg mb-2">No Data to Display</h4>
      <p className="text-muted-foreground max-w-sm">
        Add some transactions to see your income and expense overview for the year.
      </p>
    </div>
  );
}

export function OverviewChart() {
  const { isEnterprise } = useVersion();

  const chartData = data.length > 0 ? data : [
    { name: "Jan", income: 0, expenses: 0 },
    { name: "Feb", income: 0, expenses: 0 },
    { name: "Mar", income: 0, expenses: 0 },
    { name: "Apr", income: 0, expenses: 0 },
    { name: "May", income: 0, expenses: 0 },
    { name: "Jun", income: 0, expenses: 0 },
    { name: "Jul", income: 0, expenses: 0 },
    { name: "Aug", income: 0, expenses: 0 },
    { name: "Sep", income: 0, expenses: 0 },
    { name: "Oct", income: 0, expenses: 0 },
    { name: "Nov", income: 0, expenses: 0 },
    { name: "Dec", income: 0, expenses: 0 },
  ];

  const hasData = data.length > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Financial Overview</CardTitle>
        <CardDescription>
          {isEnterprise
            ? "Income vs. Expenses for the current year."
            : "A simplified look at your finances."
          }
        </CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        {isEnterprise ? (
            hasData ? (
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={chartData}>
                  <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `R${value}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--background))',
                      borderColor: 'hsl(var(--border))',
                      borderRadius: 'var(--radius)',
                    }}
                    formatter={(value: number) => `R${value.toFixed(2)}`}
                  />
                  <Legend iconSize={10} />
                  <Bar dataKey="income" fill="hsl(var(--primary))" name="Income" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expenses" fill="hsl(var(--accent))" name="Expenses" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
          ) : <EmptyChartState />
        ) : (
            <PersonalAdvice />
        )}
      </CardContent>
    </Card>
  )
}
