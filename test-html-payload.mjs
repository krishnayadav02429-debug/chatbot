const HF_TOKEN = "YOUR_HUGGINGFACE_TOKEN_HERE";
const MODEL_URL = "https://router.huggingface.co/v1/chat/completions";

async function test_payload() {
  const contextStr = `Here is the current dashboard contextual data:
Weather: Temp 22°C, Wind 5 km/h
Currency: USD 80
Citizen Profile: Name "test", City "test"
Random Fact: "test"

User Question: test

Answer the user concisely and conversationally based on the context provided above.`;

  try {
    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "Qwen/Qwen2.5-72B-Instruct",
        messages: [
          { role: "system", content: "You are a helpful Smart City Dashboard AI assistant." },
          { role: "user", content: contextStr }
        ],
        max_tokens: 150,
      })
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("API returned " + response.status + ": " + err);
    } else {
      const resData = await response.json();
      console.log(resData.choices[0].message.content);
    }
  } catch (err) {
    console.error("Chat API error:", err);
  }
}
test_payload();
