async function test_apis() {
  const urls = [
    "https://api.open-meteo.com/v1/forecast?latitude=18.52&longitude=73.86&current_weather=true",
    "https://api.exchangerate-api.com/v4/latest/INR",
    "https://randomuser.me/api/",
    "https://uselessfacts.jsph.pl/api/v2/facts/random?language=en"
  ];
  for (let url of urls) {
    try {
      let res = await fetch(url);
      if(!res.ok) throw new Error("HTTP " + res.status);
      let data = await res.json();
      console.log(`[SUCCESS] ${url} - parsed JSON`);
    } catch(e) {
      console.log(`[ERROR] ${url}: ${e}`);
    }
  }

  // LLM Call
  const HF_TOKEN = "YOUR_HUGGINGFACE_TOKEN_HERE";
  const MODEL_URL = "https://router.huggingface.co/v1/chat/completions";
  try {
    let res = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "Qwen/Qwen2.5-72B-Instruct",
        messages: [{ role: "user", content: "test" }],
        max_tokens: 10
      })
    });
    if(!res.ok) {
        let errText = await res.text();
        console.log("[ERROR] LLM: HTTP " + res.status + " " + errText);
    } else {
        let d = await res.json();
        console.log("[SUCCESS] LLM: " + JSON.stringify(d).substring(0, 50));
    }
  } catch(e) {
    console.log("[ERROR] LLM: " + e);
  }
}
test_apis();
