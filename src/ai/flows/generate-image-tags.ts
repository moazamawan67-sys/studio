'use server';

/**
 * @fileOverview Image tag generation flow using Genkit.
 *
 * This file defines a Genkit flow that takes an image data URI and generates relevant tags or keywords using AI.
 *
 * - generateImageTags - A function that takes an image data URI as input and returns a list of tags.
 * - GenerateImageTagsInput - The input type for the generateImageTags function.
 * - GenerateImageTagsOutput - The return type for the generateImageTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImageTagsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateImageTagsInput = z.infer<typeof GenerateImageTagsInputSchema>;

const GenerateImageTagsOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of tags generated for the image.'),
});
export type GenerateImageTagsOutput = z.infer<typeof GenerateImageTagsOutputSchema>;

export async function generateImageTags(input: GenerateImageTagsInput): Promise<GenerateImageTagsOutput> {
  return generateImageTagsFlow(input);
}

const generateImageTagsPrompt = ai.definePrompt({
  name: 'generateImageTagsPrompt',
  input: {schema: GenerateImageTagsInputSchema},
  output: {schema: GenerateImageTagsOutputSchema},
  prompt: `You are an AI expert in identifying objects and themes in images. Analyze the image and generate a list of relevant tags or keywords that describe the image content.

  Image: {{media url=photoDataUri}}

  The output should be a simple list of tags. Do not number them.
  Example output:
  \`\`\`json
  {
    "tags": ["sunset", "beach", "ocean", "palm trees"]
  }
  \`\`\`
  `,
});

const generateImageTagsFlow = ai.defineFlow(
  {
    name: 'generateImageTagsFlow',
    inputSchema: GenerateImageTagsInputSchema,
    outputSchema: GenerateImageTagsOutputSchema,
  },
  async input => {
    const {output} = await generateImageTagsPrompt(input);
    return output!;
  }
);
