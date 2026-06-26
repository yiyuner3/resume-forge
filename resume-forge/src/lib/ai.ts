const API_URL = "https://api.openai.com/v1/chat/completions";

export async function aiEnhance(text: string, type: "summary" | "experience" | "project"): Promise<string> {
  const prompts: Record<string, string> = {
    summary: `You are a professional resume writer. Rewrite the following professional summary to be more impactful, concise, and ATS-friendly. Use strong action verbs. Keep it under 3 sentences. Output ONLY the rewritten text, no explanation:\n\n`,
    experience: `You are a professional resume writer. Rewrite the following work experience description to be more impactful with strong action verbs and quantifiable results. Use bullet-point style with "•" prefix. Keep each point under one line. Output ONLY the rewritten text:\n\n`,
    project: `You are a professional resume writer. Rewrite the following project description to be more concise and impactful, highlighting technical achievements. Output ONLY the rewritten text:\n\n`,
  };

  const apiKey = localStorage.getItem("openai_api_key");
  if (!apiKey) {
    throw new Error("Please set your OpenAI API key in Settings");
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompts[type] + text }],
      temperature: 0.7,
      max_tokens: 500,
    }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content.trim();
}

export function setApiKey(key: string) {
  localStorage.setItem("openai_api_key", key);
}

export function getApiKey(): string {
  return localStorage.getItem("openai_api_key") || "";
}