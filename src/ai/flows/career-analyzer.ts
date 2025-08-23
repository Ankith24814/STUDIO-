// src/ai/flows/career-analyzer.ts
'use server';
/**
 * @fileOverview A career path suggestion AI agent.
 *
 * - analyzeCareerFromProfile - A function that handles the career path suggestion process.
 * - CareerProfileInput - The input type for the analyzeCareerFromProfile function.
 * - CareerProfileOutput - The return type for the analyzeCareerFromProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerProfileInputSchema = z.object({
  skills: z.string().describe('The skills of the user.'),
  interests: z.string().describe('The interests of the user.'),
  education: z.string().describe('The educational background of the user.'),
});
export type CareerProfileInput = z.infer<typeof CareerProfileInputSchema>;

const CareerProfileOutputSchema = z.object({
  careers: z.array(
    z.object({
      title: z.string().describe('The title of the career.'),
      description: z.string().describe('A short description of the career.'),
      educationPath: z.string().describe('The education path for the career.'),
      suitabilityExplanation: z.string().describe('Explanation of why the career is a good match for the user based on their skills, interests, and education.'),
    })
  ).describe('A list of recommended careers.'),
});
export type CareerProfileOutput = z.infer<typeof CareerProfileOutputSchema>;

export async function analyzeCareerFromProfile(input: CareerProfileInput): Promise<CareerProfileOutput> {
  return analyzeCareerFromProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCareerFromProfilePrompt',
  input: {schema: CareerProfileInputSchema},
  output: {schema: CareerProfileOutputSchema},
  prompt: `You are a career counselor specializing in suggesting career paths or higher education courses.

You will use the following information about the user to suggest the most suitable career paths or higher education courses.

Skills: {{{skills}}}
Interests: {{{interests}}}
Education: {{{education}}}

Suggest at least 3 potential careers based on the user's profile. For each career, provide a short description, the education path required, and an explanation of why the career is a good match for the user.

Output a JSON array of careers with the career title, a description of the career, the education path for the career, and a detailed explanation of why the career is a good match for the user based on their skills, interests, and education.

Ensure that the careers align well with the user's provided skills, interests, and educational background.

Format your response as a valid JSON array following the CareerProfileOutputSchema.`, // Ensure valid JSON format
});

const analyzeCareerFromProfileFlow = ai.defineFlow(
  {
    name: 'analyzeCareerFromProfileFlow',
    inputSchema: CareerProfileInputSchema,
    outputSchema: CareerProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
