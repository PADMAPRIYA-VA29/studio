"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { Calculation } from "@/lib/types";

interface HistoryChartProps {
  calculations: Calculation[];
}

const chartConfig = {
  principal: {
    label: "Principal",
    color: "hsl(var(--secondary-foreground))",
  },
  totalAmount: {
    label: "Total Amount",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function HistoryChart({ calculations }: HistoryChartProps) {
  // Use the most recent calculations for the chart for better readability
  const chartData = calculations
    .slice(0, 10)
    .reverse()
    .map((calc) => ({
      name: calc.timestamp.toLocaleDateString("en-US", {
        year: "2-digit",
        month: "short",
        day: "numeric",
      }),
      principal: calc.principal,
      totalAmount: calc.totalAmount,
    }));

  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="name"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
          />
          <YAxis
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar
            dataKey="principal"
            fill="var(--color-principal)"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="totalAmount"
            fill="var(--color-totalAmount)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
