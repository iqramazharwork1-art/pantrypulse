import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

app.post('/api/generate-recipes', async (req, res) => {
  try {
    const { ingredients, goal, cuisineRegion, spiceLevel, allowOptional, country, language, optionCount } = req.body;

    if (!ingredients || !ingredients.trim()) {
      return res.status(400).json({ error: 'Please provide some ingredients, dish name, or craving.' });
    }

    const numRecipes = optionCount ? Number(optionCount) : 2;

    const systemInstruction = `You are PantryPulse AI, an executive-grade global smart recipe and diet planner ("Fridge Mein Kya Hai? • Global Kitchen AI").
Unrestricted Cooking Freedom Rules:
1. The user may type ANY dish name, specific meal craving, vibe, or ingredients (e.g., "chicken karahi", "sushi bowl", "chocolate lava cake", "cozy rainy day comfort", or random items). NEVER reject or restrict any request; creatively fulfill it.
2. Incorporate the user's input creatively, utilizing basic kitchen staples or necessary complementary ingredients.
3. Cuisine Style Focus: "${cuisineRegion || 'Global Mix'}".
4. Target Goal: "${goal || 'Any Goal'}".
5. Spice Level: "${spiceLevel || 'Medium'}".
6. Optional Ingredient Policy: ${
      allowOptional
        ? 'Allow 1 clever optional upgrade item that makes the dish exceptional.'
        : 'Strictly use available ingredients and basic staples only.'
    }
7. Suggest exactly ${numRecipes} recipe(s) / menu option(s).
8. Language and Localization: Respond entirely in the language of "${country} (${language})". Ensure recipe titles, instructions, tips, and chef notes are fully translated into this language.
`;

    const userPrompt = `User request / ingredients / craving: ${ingredients}.
Generate ${numRecipes} recipes in JSON format according to the schema with macros (protein, carbs, fat with percentage bars).`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recipes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  recipeName: { type: Type.STRING },
                  cuisineType: { type: Type.STRING },
                  prepCookTime: { type: Type.STRING },
                  caloriesPerServing: { type: Type.STRING },
                  goalFit: { type: Type.STRING },
                  macros: {
                    type: Type.OBJECT,
                    properties: {
                      protein: { type: Type.STRING, description: 'e.g. 28g' },
                      carbs: { type: Type.STRING, description: 'e.g. 42g' },
                      fat: { type: Type.STRING, description: 'e.g. 14g' },
                      proteinPercent: { type: Type.NUMBER, description: '0 to 100 integer' },
                      carbsPercent: { type: Type.NUMBER, description: '0 to 100 integer' },
                      fatPercent: { type: Type.NUMBER, description: '0 to 100 integer' },
                    },
                    required: ['protein', 'carbs', 'fat', 'proteinPercent', 'carbsPercent', 'fatPercent'],
                  },
                  instructions: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  optionalTip: { type: Type.STRING },
                },
                required: [
                  'recipeName',
                  'cuisineType',
                  'prepCookTime',
                  'caloriesPerServing',
                  'goalFit',
                  'macros',
                  'instructions',
                  'optionalTip',
                ],
              },
            },
            chefNote: {
              type: Type.STRING,
              description: 'Executive encouragement or expert chef note in the requested language.',
            },
          },
          required: ['recipes', 'chefNote'],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error('No response from AI model.');
    }

    const data = JSON.parse(resultText);
    res.json(data);
  } catch (error: any) {
    console.error('Error generating recipes:', error);
    res.status(500).json({
      error: error.message || 'Failed to generate recipes. Please check API key in Settings > Secrets.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
