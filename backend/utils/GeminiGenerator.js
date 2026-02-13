const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateAIRecipe(ingredients) {
  const model = genAI.getGenerativeModel({
    model: "models/text-bison-001"
  });

  const prompt = `
  Create a detailed cooking recipe using these ingredients:
  ${ingredients.join(", ")}

  Return ONLY valid JSON in this format:

  {
    "title": "",
    "ingredients": [],
    "instructions": [],
    "cookingTime": "",
    "difficulty": "",
    "flavourPairings": []
  }
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  return JSON.parse(text);
}

module.exports = { generateAIRecipe };
