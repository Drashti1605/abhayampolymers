import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {Plugin} from 'genkit/types';

const plugins: Plugin[] = [];
if (
  process.env.GEMINI_API_KEY &&
  process.env.GEMINI_API_KEY !== 'YOUR_API_KEY_HERE'
) {
  plugins.push(googleAI());
}

export const ai = genkit({
  plugins,
  model: 'googleai/gemini-2.5-flash',
});
