const { Anthropic } = require('@anthropic-ai/sdk');
require('dotenv').config();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY, // Defaults to ANTHROPIC_API_KEY env var
});

async function generateArchitecture(prompt) {
  const systemPrompt = `You are an expert Cloud Architect and Full-Stack Developer. 
Given the user's prompt, generate a JSON response with the following keys:
- name: (string) Project name
- services: (array of strings) AWS Services to use (e.g. Lambda, S3, RDS)
- frontendStack: (string) Recommended frontend tech (e.g. React/Vite/Tailwind)
- backendStack: (string) Recommended backend tech (e.g. Node.js Express)
- databaseSchema: (string) A short summary of the database schema.
Ensure your response is valid JSON.`;

  const msg = await anthropic.messages.create({
    model: "claude-3-haiku-20240307",
    max_tokens: 1000,
    temperature: 0,
    system: systemPrompt,
    messages: [
      {
        "role": "user",
        "content": [
          {
            "type": "text",
            "text": `Design a system for: ${prompt}`
          }
        ]
      }
    ]
  });

  try {
    const jsonString = msg.content[0].text;
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Failed to parse JSON from Anthropic:", msg.content[0].text);
    throw new Error('LLM did not return valid JSON');
  }
}

module.exports = {
  generateArchitecture
};
