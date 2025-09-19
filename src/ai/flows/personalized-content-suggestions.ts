'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized content suggestions to users based on their interests and concerns.
 *
 * The flow takes a user's query as input and returns a list of suggested content items with highlighted benefits.
 *
 * @interface PersonalizedContentSuggestionsInput - The input type for the personalizedContentSuggestions function.
 * @interface PersonalizedContentSuggestionsOutput - The output type for the personalizedContentSuggestions function.
 * @function personalizedContentSuggestions - A function that takes PersonalizedContentSuggestionsInput and returns a Promise of PersonalizedContentSuggestionsOutput.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedContentSuggestionsInputSchema = z.object({
  query: z
    .string()
    .describe("The user's query or browsing history, expressing their interests and concerns."),
});
export type PersonalizedContentSuggestionsInput = z.infer<
  typeof PersonalizedContentSuggestionsInputSchema
>;

const PersonalizedContentSuggestionsOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      title: z.string().describe('The title of the suggested content item.'),
      url: z.string().describe('The URL of the suggested content item.'),
      highlightedBenefits: z
        .string()
        .describe(
          'A string containing the benefits of the content item, tailored to the user query. Can include HTML formatting.'
        ),
    })
  ),
});
export type PersonalizedContentSuggestionsOutput = z.infer<
  typeof PersonalizedContentSuggestionsOutputSchema
>;

export async function personalizedContentSuggestions(
  input: PersonalizedContentSuggestionsInput
): Promise<PersonalizedContentSuggestionsOutput> {
  return personalizedContentSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedContentSuggestionsPrompt',
  input: {schema: PersonalizedContentSuggestionsInputSchema},
  output: {schema: PersonalizedContentSuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized content suggestions to users visiting a neuropsychoanalyst and psychotraumatologist's website.

  Based on the user's query, identify the most relevant content items on the website and highlight the benefits that align with their needs and interests.

  The website has the following content items:

  - Title: "O que é neuropsicanálise e psicotraumatologia?", URL: "/about", Benefits: "Understanding the connection between mind and brain, identifying and treating emotional traumas, achieving emotional balance."
  - Title: "Benefícios para o Paciente", URL: "/benefits", Benefits: "Overcoming traumas and emotional blocks, improving relationships and self-confidence, increasing mental clarity and focus, breaking repetitive patterns of suffering, resgating self-esteem and well-being, developing emotional equilibrium."
  - Title: "Sobre o Doutor", URL: "/doctor", Benefits: "Learning about Dr. Fábio Araújo’s background and expertise in neuropsychoanalysis and psychotraumatology."
  - Title: "FAQ", URL: "/faq", Benefits: "Answers to frequently asked questions about neuropsychoanalysis and psychotraumatology."

  User Query: {{{query}}}

  Format the highlighted benefits as a string that could be rendered as HTML (if necessary).
  `,
});

const personalizedContentSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedContentSuggestionsFlow',
    inputSchema: PersonalizedContentSuggestionsInputSchema,
    outputSchema: PersonalizedContentSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
