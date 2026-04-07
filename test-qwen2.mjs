import fetch from "node-fetch";

const HF_TOKEN = "YOUR_HUGGINGFACE_TOKEN_HERE";
const MODEL_URL = "https://router.huggingface.co/v1/chat/completions";

async function test(question) {
  const contextStr = `Here is the current dashboard contextual data:
Weather: Temp 22.5°C, Wind 3.9 km/h
Currency (1 INR equals): USD 0.012, EUR 0.011, GBP 0.009
Citizen Profile: Name "John Doe", City "Berlin"
Random Fact: "Cats sleep 70% of their lives."

User Question: ${question}

Answer the user concisely and conversationally based on the context provided above.`;

  const res = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "Qwen/Qwen2.5-72B-Instruct",
        messages: [
          { role: "system", content: "You are an AI assistant designed to extract information from the provided context and answer user's questions based ONLY on that context." },
          { role: "user", content: contextStr }
        ],
        max_tokens: 150,
      })
  });
  console.log(await res.text());
}

await test("What is the weather like?");
await test("Who is the citizen?");
