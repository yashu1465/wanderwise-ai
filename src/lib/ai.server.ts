// Server-only Gemini helper. Never import this file from frontend code.
// The key is read from process.env on the server, so it is never sent to the browser.

const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models";
const DEFAULT_MODEL = "gemini-3.8-flash";
const TIMEOUT_MS = 60_000; // per attempt
const MAX_RETRIES = 3; // retries after the first attempt (4 attempts in total)
const BASE_DELAY_MS = 1_000; // waits 1s, 2s, 4s

type GeminiErrorBody = {
  error?: { code?: number; message?: string; status?: string };
};

type GeminiResponse = {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
    finishReason?: string;
  }>;
  promptFeedback?: { blockReason?: string };
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Only temporary conditions are retried. Bad keys, missing models etc. are permanent. */
function isRetryable(httpStatus: number, geminiStatus: string): boolean {
  return httpStatus === 503 || httpStatus === 429 || geminiStatus === "RESOURCE_EXHAUSTED";
}

async function fetchOnce(url: string, apiKey: string, body: string, model: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Key goes in a header, not the URL, so it never appears in logs or error text.
        "x-goog-api-key": apiKey,
      },
      body,
      signal: controller.signal,
    });
  } catch (e) {
    if (e instanceof Error && e.name === "AbortError") {
      console.error("[Gemini] request timed out", { model, timeoutMs: TIMEOUT_MS });
      throw new Error("The AI request timed out. Please try again.");
    }
    console.error("[Gemini] network error", {
      model,
      message: e instanceof Error ? e.message : String(e),
    });
    throw new Error("Could not reach the Gemini API. Check your internet connection and try again.");
  } finally {
    clearTimeout(timer);
  }
}

function buildHttpError(
  httpStatus: number,
  geminiStatus: string,
  detail: string,
  model: string,
  attempts: number,
): Error {
  if (httpStatus === 400 && /api key/i.test(detail)) {
    return new Error(
      `Gemini rejected the API key (HTTP 400). Check that GEMINI_API_KEY in .env is correct. Details: ${detail}`,
    );
  }
  if (httpStatus === 401 || httpStatus === 403) {
    return new Error(
      `Gemini rejected the API key or this key isn't allowed to use the model (HTTP ${httpStatus}). Check GEMINI_API_KEY in .env and that the Generative Language API is enabled for it. Details: ${detail}`,
    );
  }
  if (httpStatus === 429 || geminiStatus === "RESOURCE_EXHAUSTED") {
    return new Error(
      `Gemini quota or rate limit still reached after ${attempts} attempts (HTTP ${httpStatus}). The free tier has per-minute and per-day limits. Wait and try again, or check your quota at aistudio.google.com. Details: ${detail}`,
    );
  }
  if (httpStatus === 404) {
    return new Error(
      `The model "${model}" was not found or isn't available to your key (HTTP 404). Details: ${detail}`,
    );
  }
  if (httpStatus === 503) {
    return new Error(
      `Gemini is still unavailable after ${attempts} attempts (HTTP 503). The model is under high demand. Please try again in a few minutes. Details: ${detail}`,
    );
  }
  if (httpStatus >= 500) {
    return new Error(`Gemini server error (HTTP ${httpStatus}). Details: ${detail}`);
  }
  return new Error(`Gemini error (HTTP ${httpStatus}). Details: ${detail}`);
}

export async function runAI(system: string, prompt: string): Promise<string> {
  const apiKey = process.env["GEMINI_API_KEY"]?.trim();
  if (!apiKey) {
    console.error("[Gemini] GEMINI_API_KEY is missing from the environment.");
    throw new Error(
      "GEMINI_API_KEY is not set. Add it to the .env file in the project root and restart the dev server.",
    );
  }

  const model = process.env["GEMINI_MODEL"]?.trim() || DEFAULT_MODEL;
  const url = `${GEMINI_BASE}/${encodeURIComponent(model)}:generateContent`;
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.7 },
  });

  let res: Response | null = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    res = await fetchOnce(url, apiKey, body, model);
    if (res.ok) break;

    let errBody: GeminiErrorBody = {};
    try {
      errBody = (await res.json()) as GeminiErrorBody;
    } catch {
      // response had no JSON body
    }
    const geminiStatus = errBody.error?.status ?? "";
    const detail = errBody.error?.message ?? `HTTP ${res.status}`;

    console.error("[Gemini] request failed", {
      attempt: attempt + 1,
      of: MAX_RETRIES + 1,
      httpStatus: res.status,
      geminiStatus: geminiStatus || null,
      model,
      message: detail,
    });

    if (isRetryable(res.status, geminiStatus) && attempt < MAX_RETRIES) {
      const delay = BASE_DELAY_MS * 2 ** attempt; // 1000, 2000, 4000
      console.error(`[Gemini] temporary error, retrying in ${delay / 1000}s`, {
        retry: attempt + 1,
        of: MAX_RETRIES,
      });
      await sleep(delay);
      continue;
    }

    throw buildHttpError(res.status, geminiStatus, detail, model, attempt + 1);
  }

  if (!res || !res.ok) {
    throw new Error("Gemini request failed. Please try again.");
  }

  const data = (await res.json()) as GeminiResponse;

  if (data.promptFeedback?.blockReason) {
    console.error("[Gemini] prompt blocked", {
      model,
      blockReason: data.promptFeedback.blockReason,
    });
    throw new Error(
      `Gemini blocked this request (${data.promptFeedback.blockReason}). Try rephrasing your question.`,
    );
  }

  const text = (data.candidates?.[0]?.content?.parts ?? [])
    .map((p) => p.text ?? "")
    .join("")
    .trim();

  if (!text) {
    const reason = data.candidates?.[0]?.finishReason;
    console.error("[Gemini] empty response", { model, finishReason: reason ?? null });
    throw new Error(
      reason && reason !== "STOP"
        ? `Gemini returned no text (reason: ${reason}). Try rephrasing your question.`
        : "Gemini returned an empty response. Please try again.",
    );
  }
  return text;
}