"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { suggestVisualizationType } from "@/ai/flows/suggest-visualization-type";
import type { Calculation } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Banknote,
  Calendar,
  Calculator,
  Loader2,
  Percent,
  Sparkles,
} from "lucide-react";

// Schema for form validation
const formSchema = z.object({
  principal: z.coerce.number().positive({ message: "Must be greater than 0" }),
  rate: z.coerce.number().positive({ message: "Must be greater than 0" }),
  time: z.coerce.number().positive({ message: "Must be greater than 0" }),
});

type FormValues = z.infer<typeof formSchema>;

type CalculationResult = {
  simpleInterest: number;
  totalAmount: number;
};

type VisualizationSuggestion = {
  visualizationType: string;
  reasoning: string;
};

interface CalculatorCardProps {
  onCalculate: (calculation: Calculation) => void;
}

export function CalculatorCard({ onCalculate }: CalculatorCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [suggestion, setSuggestion] = useState<VisualizationSuggestion | null>(
    null
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      principal: 1000,
      rate: 5,
      time: 10,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    setResult(null);
    setSuggestion(null);

    // Calculate interest
    const simpleInterest = (data.principal * data.rate * data.time) / 100;
    const totalAmount = data.principal + simpleInterest;

    // Get AI suggestion
    try {
      const aiSuggestion = await suggestVisualizationType({
        principalAmount: data.principal,
        interestRate: data.rate / 100,
        timePeriod: data.time,
      });
      setSuggestion(aiSuggestion);
    } catch (error) {
      console.error("AI suggestion failed:", error);
    }

    setResult({ simpleInterest, totalAmount });
    setIsLoading(false);

    // Create a new calculation record and pass it to the parent
    const newCalculation: Calculation = {
      id: crypto.randomUUID(),
      timestamp: new Date(),
      principal: data.principal,
      rate: data.rate,
      time: data.time,
      simpleInterest: simpleInterest,
      totalAmount: totalAmount,
    };
    onCalculate(newCalculation);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Calculator className="size-6 text-primary" />
          <div >
            <CardTitle className="font-headline">Interest Calculator</CardTitle>
            <CardDescription>
              Calculate simple interest and save it to your history.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <FormField
              control={form.control}
              name="principal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Principal Amount ($)</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Banknote className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input
                        type="number"
                        placeholder="e.g., 1000"
                        className="pl-10"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="rate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Annual Interest Rate (%)</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Percent className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input
                        type="number"
                        placeholder="e.g., 5"
                        className="pl-10"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="time"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Time Period (Years)</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input
                        type="number"
                        placeholder="e.g., 10"
                        className="pl-10"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="lg:col-start-4 flex items-end">
              <Button type="submit" disabled={isLoading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Calculating...
                  </>
                ) : (
                  "Calculate & Save Interest"
                )}
              </Button>
            </div>
          </CardContent>
        </form>
      </Form>
      {(result || suggestion) && (
        <CardFooter className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-6">
          {result && (
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Calculation Results</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card className="bg-secondary/50">
                  <CardHeader>
                    <CardDescription>Simple Interest</CardDescription>
                    <CardTitle className="text-primary">
                      {result.simpleInterest.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })}
                    </CardTitle>
                  </CardHeader>
                </Card>
                 <Card className="bg-secondary/50">
                  <CardHeader>
                    <CardDescription>Total Amount</CardDescription>
                    <CardTitle>
                      {result.totalAmount.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })}
                    </CardTitle>
                  </CardHeader>
                </Card>
              </div>
            </div>
          )}
          {suggestion && (
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardDescription className="flex items-center gap-2">
                  <Sparkles className="size-4 text-primary" />
                  AI Visualization Suggestion
                </CardDescription>
                <CardTitle className="text-lg text-primary">{suggestion.visualizationType}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{suggestion.reasoning}</p>
              </CardContent>
            </Card>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
