"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useVersion } from "@/lib/hooks/use-version.tsx";
import { Lightbulb } from "lucide-react";

const data = [
  { name: "Jan", income: 4000, expenses: 2400 },
  { name: "Feb", income: 3000, expenses: 1398 },
  { name: "Mar", income: 2000, expenses: 9800 },
  { name: "Apr", income: 2780, expenses: 3908 },
  { name: "May", income: 1890, expenses: 4800 },
  { name: "Jun", income: 2390, expenses: 3800 },
  { name: "Jul", income: 3490, expenses: 4300 },
  { name: "Aug", income: 3250, expenses: 2300 },
  { name: "Sep", income: 2900, expenses: 2600 },
  { name: "Oct", income: 3100, expenses: 2900 },
  { name: "Nov", income: 3300, expenses: 3100 },
  { name: "Dec", income: 4100, expenses: 3500 },
]

function PersonalAdvice() {
    return (
        <div className="flex flex-col items-center justify-center h-[350px] text-center p-4">
            <Lightbulb className="h-10 w-10 text-yellow-400 mb-4" />
            <h4 className="font-semibold text-lg mb-2">Your Financial Tip</h4>
            <p className="text-muted-foreground">
                Looking good! Your income for January was significantly higher than your expenses. Keep an eye on March, as expenses were higher than income. Consider reviewing your spending for that month to find potential savings.
            </p>
             <p className="text-xs text-muted-foreground mt-6">
                Upgrade to Enterprise for detailed charts and AI-powered predictions.
            </p>
        </div>
    );
}

export function OverviewChart() {
  const { isEnterprise } = useVersion();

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
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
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
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                }}
              />
              <Legend iconSize={10} />
              <Bar dataKey="income" fill="hsl(var(--primary))" name="Income" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="hsl(var(--accent))" name="Expenses" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
            <PersonalAdvice />
        )}
      </CardContent>
    </Card>
  )
}
