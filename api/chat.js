export const config = {
  runtime: 'edge',
};

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const { contextStr } = await req.json();

    // Use environment variable first, but fallback to the token the user provided.
    // In Vercel, it is highly recommended to configure HF_TOKEN in Project Settings > Environment Variables
    const HF_TOKEN = process.env.HF_TOKEN;
    const MODEL_URL = "https://router.huggingface.co/v1/chat/completions";

    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "Qwen/Qwen2.5-72B-Instruct",
        messages: [
          { role: "system", content: "You are the Smart City Dashboard AI. The user will provide real-time dashboard data in their prompt. You MUST use this data to answer their questions accurately. Do not say you lack access to real-time data." },
          { role: "user", content: contextStr }
        ],
        max_tokens: 150,
      })
    });

    const data = await response.json();
    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: {
        'Content-Type': 'application/json'
      }
    });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}
