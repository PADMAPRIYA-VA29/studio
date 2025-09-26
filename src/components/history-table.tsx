"use client";

import type { Calculation } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";

interface HistoryTableProps {
  calculations: Calculation[];
}

export function HistoryTable({ calculations }: HistoryTableProps) {
  const formatCurrency = (amount: number) => {
    return amount.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  };

  return (
    <ScrollArea className="h-[400px] rounded-md border">
      <Table>
        <TableCaption>A list of your recent calculations.</TableCaption>
        <TableHeader className="sticky top-0 bg-card">
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Principal</TableHead>
            <TableHead className="text-right">Rate</TableHead>
            <TableHead className="text-right">Time</TableHead>
            <TableHead className="text-right">Simple Interest</TableHead>
            <TableHead className="text-right">Total Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {calculations.map((calc) => (
            <TableRow key={calc.id}>
              <TableCell className="font-medium">
                {calc.timestamp.toLocaleDateString("en-GB")}
              </TableCell>
              <TableCell className="text-right">
                {formatCurrency(calc.principal)}
              </TableCell>
              <TableCell className="text-right">{calc.rate}%</TableCell>
              <TableCell className="text-right">{calc.time} yr</TableCell>
              <TableCell className="text-right text-primary font-medium">
                {formatCurrency(calc.simpleInterest)}
              </TableCell>
              <TableCell className="text-right font-semibold">
                {formatCurrency(calc.totalAmount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
