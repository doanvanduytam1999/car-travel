'use server';

/**
 * @fileOverview A Genkit flow for generating personalized itinerary recommendations based on user preferences.
 *
 * - generatePersonalizedItinerary - A function that generates a personalized itinerary recommendation.
 * - PersonalizedItineraryInput - The input type for the generatePersonalizedItinerary function.
 * - PersonalizedItineraryOutput - The return type for the generatePersonalizedItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedItineraryInputSchema = z.object({
  serviceType: z
    .string()
    .describe('The type of service requested (e.g., airport transfer, private tour).'),
  interests: z
    .string()
    .describe(
      'The interests of the user, such as beaches, historical sites, local cuisine.'
    ),
  travelSeason: z
    .string()
    .describe(
      'The season in which the user is traveling (e.g., dry season, rainy season).'
    ),
  duration: z
    .string()
    .describe('The duration of the tour or rental period (e.g., half-day, full day).'),
  additionalPreferences: z
    .string()
    .optional()
    .describe('Any additional preferences or requests from the user.'),
});

export type PersonalizedItineraryInput = z.infer<
  typeof PersonalizedItineraryInputSchema
>;

const PersonalizedItineraryOutputSchema = z.object({
  itineraryRecommendation: z
    .string()
    .describe(
      'A detailed itinerary recommendation based on the user input including locations, activities and timings.'
    ),
});

export type PersonalizedItineraryOutput = z.infer<
  typeof PersonalizedItineraryOutputSchema
>;

export async function generatePersonalizedItinerary(
  input: PersonalizedItineraryInput
): Promise<PersonalizedItineraryOutput> {
  return personalizedItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedItineraryPrompt',
  input: {schema: PersonalizedItineraryInputSchema},
  output: {schema: PersonalizedItineraryOutputSchema},
  prompt: `You are a travel expert specializing in creating personalized itineraries for tourists in Phu Quoc, Vietnam.

  Based on the user's preferences, create a detailed itinerary including locations, activities, and timings.
  Consider the season, duration, and any additional requests.

  Service Type: {{{serviceType}}}
  Interests: {{{interests}}}
  Travel Season: {{{travelSeason}}}
  Duration: {{{duration}}}
  Additional Preferences: {{{additionalPreferences}}}

  Itinerary Recommendation:`,
});

const personalizedItineraryFlow = ai.defineFlow(
  {
    name: 'personalizedItineraryFlow',
    inputSchema: PersonalizedItineraryInputSchema,
    outputSchema: PersonalizedItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
