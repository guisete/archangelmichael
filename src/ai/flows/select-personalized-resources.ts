'use server';

/**
 * @fileOverview Selects personalized resources based on the user's spiritual profile.
 *
 * - selectPersonalizedResources - A function that selects personalized resources.
 * - SelectPersonalizedResourcesInput - The input type for the selectPersonalizedResources function.
 * - SelectPersonalizedResourcesOutput - The return type for the selectPersonalizedResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SelectPersonalizedResourcesInputSchema = z.object({
  spiritualProfile: z
    .string()
    .describe("The user's spiritual profile (e.g., 'Warrior of Light', 'Pilgrim of Faith', 'Spiritual Seeker', 'Heart in Awakening')."),
});
export type SelectPersonalizedResourcesInput = z.infer<typeof SelectPersonalizedResourcesInputSchema>;

const SelectPersonalizedResourcesOutputSchema = z.object({
  prayer: z.string().describe('A specific prayer recommendation.'),
  novena: z.string().describe('A novena recommendation.'),
  growthPlan: z.string().describe('A 40-day growth plan recommendation.'),
  readingList: z.string().describe('A reading list recommendation.'),
  weeklyPurpose: z.string().describe('A suggested weekly purpose.'),
  specialIntentions: z.string().describe('Suggestions for special intentions.'),
});
export type SelectPersonalizedResourcesOutput = z.infer<typeof SelectPersonalizedResourcesOutputSchema>;

export async function selectPersonalizedResources(
  input: SelectPersonalizedResourcesInput
): Promise<SelectPersonalizedResourcesOutput> {
  return selectPersonalizedResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'selectPersonalizedResourcesPrompt',
  input: {schema: SelectPersonalizedResourcesInputSchema},
  output: {schema: SelectPersonalizedResourcesOutputSchema},
  prompt: `Based on the user's spiritual profile, select personalized resources.

Spiritual Profile: {{{spiritualProfile}}}

Consider the following resources:
- Prayers: Traditional Catholic prayers, prayers to St. Michael, etc.
- Novenas: Novenas for healing, protection, guidance, etc.
- Growth Plans: 40-day plans for spiritual growth, based on specific virtues or themes.
- Reading Lists: Books on spirituality, faith, and personal development.
- Weekly Purposes: Practical actions to take each week to grow spiritually.
- Special Intentions: Specific intentions to focus on in prayer.

Provide specific recommendations for each resource based on the spiritual profile.
Response:
Prayer: 
Novena:
GrowthPlan:
ReadingList:
WeeklyPurpose:
SpecialIntentions:`,
});

const selectPersonalizedResourcesFlow = ai.defineFlow(
  {
    name: 'selectPersonalizedResourcesFlow',
    inputSchema: SelectPersonalizedResourcesInputSchema,
    outputSchema: SelectPersonalizedResourcesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
