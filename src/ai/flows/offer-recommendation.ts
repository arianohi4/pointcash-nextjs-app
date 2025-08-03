'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized offer recommendations to users.
 *
 * - getOfferRecommendations - A function that takes user activity and profile information to recommend relevant offers.
 * - OfferRecommendationInput - The input type for the getOfferRecommendations function.
 * - OfferRecommendationOutput - The return type for the getOfferRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OfferRecommendationInputSchema = z.object({
  userActivity: z
    .string()
    .describe(
      'A detailed history of the user activity on the platform, including offer completions, survey participations, and cashout history.'
    ),
  userProfile: z
    .string()
    .describe(
      'Information about the user, including their demographics, interests, and platform usage patterns.'
    ),
});
export type OfferRecommendationInput = z.infer<typeof OfferRecommendationInputSchema>;

const OfferRecommendationOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of recommended offers tailored to the user.'),
});
export type OfferRecommendationOutput = z.infer<typeof OfferRecommendationOutputSchema>;

export async function getOfferRecommendations(input: OfferRecommendationInput): Promise<OfferRecommendationOutput> {
  return offerRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'offerRecommendationPrompt',
  input: {schema: OfferRecommendationInputSchema},
  output: {schema: OfferRecommendationOutputSchema},
  prompt: `You are an AI assistant that recommends offers to users based on their past activity and profile.

  User Activity: {{{userActivity}}}
  User Profile: {{{userProfile}}}

  Based on this information, recommend a list of offers that the user might be interested in. Return the recommendations as a simple array of offer names or descriptions.
  Ensure that the offers are relevant to the user's interests and activity.
  Limit to 5 recommendations.
  `,
});

const offerRecommendationFlow = ai.defineFlow(
  {
    name: 'offerRecommendationFlow',
    inputSchema: OfferRecommendationInputSchema,
    outputSchema: OfferRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
