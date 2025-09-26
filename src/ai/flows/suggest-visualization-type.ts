'use server';

/**
 * @fileOverview An AI agent that suggests the best type of graph or chart to visualize investment growth.
 *
 * - suggestVisualizationType - A function that suggests a visualization type based on the data.
 * - SuggestVisualizationTypeInput - The input type for the suggestVisualizationType function.
 * - SuggestVisualizationTypeOutput - The return type for the suggestVisualizationType function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestVisualizationTypeInputSchema = z.object({
  principalAmount: z
    .number()
    .describe('The initial principal amount of the investment.'),
  interestRate: z.number().describe('The annual interest rate as a decimal.'),
  timePeriod: z.number().describe('The time period in years.'),
  historicalDataPoints: z
    .number()
    .optional()
    .describe(
      'The number of historical data points available for visualization, if any.'
    ),
});
export type SuggestVisualizationTypeInput = z.infer<
  typeof SuggestVisualizationTypeInputSchema
>;

const SuggestVisualizationTypeOutputSchema = z.object({
  visualizationType: z
    .string()
    .describe(
      'The suggested type of graph or chart to use for visualizing the investment growth data (e.g., bar chart, line graph).'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the suggested visualization type, explaining why it is the most appropriate for the given data.'
    ),
});
export type SuggestVisualizationTypeOutput = z.infer<
  typeof SuggestVisualizationTypeOutputSchema
>;

export async function suggestVisualizationType(
  input: SuggestVisualizationTypeInput
): Promise<SuggestVisualizationTypeOutput> {
  return suggestVisualizationTypeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestVisualizationTypePrompt',
  input: {schema: SuggestVisualizationTypeInputSchema},
  output: {schema: SuggestVisualizationTypeOutputSchema},
  prompt: `You are an expert data visualization consultant. Given the following information about an investment, suggest the best type of graph or chart to visualize its growth over time.

Principal Amount: {{{principalAmount}}}
Annual Interest Rate: {{{interestRate}}}
Time Period (Years): {{{timePeriod}}}
Historical Data Points: {{{historicalDataPoints}}}

Consider these factors when making your suggestion:

*   The number of data points available.
*   The need to compare values (e.g., principal vs. total amount).
*   The goal of showing growth over time.

Respond with the suggested visualization type and a brief explanation of your reasoning.

For example:

visualizationType: Line graph
reasoning: A line graph is ideal for showing the growth of the investment over time, as it clearly illustrates the trend and progression of the value.

Output the visualization type and reasoning as described above, making sure that visualizationType and reasoning fields are present in the output.`,
});

const suggestVisualizationTypeFlow = ai.defineFlow(
  {
    name: 'suggestVisualizationTypeFlow',
    inputSchema: SuggestVisualizationTypeInputSchema,
    outputSchema: SuggestVisualizationTypeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
