"use client";

import { useState } from "react";
import { CalculatorCard } from "@/components/calculator-card";
import { HistoryCard } from "@/components/history-card";
import { LogoIcon } from "@/components/icons";
import type { Calculation } from "@/lib/types";

// Initial mock data to showcase the history feature on first load.
const initialHistory: Calculation[] = [
  {
    id: "1",
    timestamp: new Date("2023-05-15T00:00:00.000Z"),
    principal: 1000,
    rate: 5,
    time: 10,
    simpleInterest: 500,
    totalAmount: 1500,
  },
  {
    id: "2",
    timestamp: new Date("2023-11-20T00:00:00.000Z"),
    principal: 2500,
    rate: 3.5,
    time: 5,
    simpleInterest: 437.5,
    totalAmount: 2937.5,
  },
];

export default function Home() {
  const [history, setHistory] = useState<Calculation[]>(initialHistory);

  const handleNewCalculation = (calculation: Calculation) => {
    setHistory((prevHistory) => [calculation, ...prevHistory]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-4">
          <LogoIcon />
          <div>
            <h1 className="text-2xl font-bold font-headline text-foreground">
              Interest Insights
            </h1>
            <p className="text-muted-foreground">
              Your simple interest calculator and visualizer.
            </p>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="space-y-8">
          <CalculatorCard onCalculate={handleNewCalculation} />
          <HistoryCard calculations={history} />
        </div>
      </main>

      <footer className="py-6 text-center text-muted-foreground text-sm">
        <p>Built with Firebase Studio</p>
      </footer>
    </div>
  );
}
