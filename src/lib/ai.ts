import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { z } from 'zod';

export async function categorizeTransaction(
  description: string,
  amount: number,
  type: string,
  existingCategories: string[]
) {
  try {
    const prompt = `You are a helpful financial assistant for a Brazilian personal finance app.
A user added a new transaction.
Description: "${description}"
Amount: R$${amount}
Type: ${type} (can be EXPENSE, INCOME, or TRANSFER)

The user has created a STRICT set of categories/sub-categories:
[${existingCategories.length > 0 ? existingCategories.join(', ') : 'None'}]

CRITICAL RULE: You MUST classify this transaction into EXACTLY ONE of the categories provided in the array above. Do not invent new names. Do not translate. Be extremely precise. Match the strings exactly.
If the array is empty or if the transaction is completely unrelated to any of the options and you are absolutely unsure, just return "Outros".

Return a JSON object with the category name.`;

    const result = await generateObject({
      model: google('gemini-2.5-flash'), // or gemini-2.5-pro, fallback to gemini-1.5-flash
      schema: z.object({
        category: z.string().describe('The name of the sub-category matching exactly the array provided, or Outros.'),
      }),
      prompt,
    });

    return result.object.category;
  } catch (error) {
    console.error('Error generating AI categorization:', error);
    // Fallback based on type
    return type === 'INCOME' ? 'Receita' : 'Outros';
  }
}
