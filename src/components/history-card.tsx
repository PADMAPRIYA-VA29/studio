"use client";

import type { Calculation } from "@/lib/types";
import { HistoryChart } from "./history-chart";
import { HistoryTable } from "./history-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { History } from "lucide-react";

interface HistoryCardProps {
  calculations: Calculation[];
}

export function HistoryCard({ calculations }: HistoryCardProps) {
  if (calculations.length === 0) {
    return (
      <Card className="text-center">
        <CardHeader>
          <div className="flex items-center gap-3 justify-center">
             <History className="size-6 text-muted-foreground" />
             <CardTitle className="font-headline text-muted-foreground">History is Empty</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Perform a calculation to see your history here.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <History className="size-6 text-primary" />
          <div>
            <CardTitle className="font-headline">
              Calculation History & Visualization
            </CardTitle>
            <CardDescription>
              Visualize and review your past interest calculations.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold mb-4">Growth Comparison</h3>
          <HistoryChart calculations={calculations} />
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Detailed Records</h3>
          <HistoryTable calculations={calculations} />
        </div>
      </CardContent>
    </Card>
  );
}
