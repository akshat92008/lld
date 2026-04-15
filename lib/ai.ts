import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY });

export async function generateInsights(data: any) {
  const prompt = `You are a hyperlocal business growth strategist.

Based on:
- competitor data: ${JSON.stringify(data.competitors)}
- reviews: ${JSON.stringify(data.reviews)}
- trends: ${JSON.stringify(data.trends)}

Generate:
1. competitor strengths and weaknesses
2. demand signals
3. weekly action plan (5 actions)

Each action must be:
- specific
- actionable
- revenue-focused`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          competitors: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
            },
          },
          demand_signals: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          weekly_plan: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                action: { type: Type.STRING },
                description: { type: Type.STRING },
                expected_impact: { type: Type.STRING },
              },
            },
          },
        },
        required: ['competitors', 'demand_signals', 'weekly_plan'],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error('Failed to generate insights');
  }

  return JSON.parse(text);
}
