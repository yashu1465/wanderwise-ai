import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/ai.server-DEK5ovCr.js
var GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models";
var DEFAULT_MODEL = "gemini-3.8-flash";
var TIMEOUT_MS = 6e4;
var MAX_RETRIES = 3;
var BASE_DELAY_MS = 1e3;
function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
/** Only temporary conditions are retried. Bad keys, missing models etc. are permanent. */
function isRetryable(httpStatus, geminiStatus) {
	return httpStatus === 503 || httpStatus === 429 || geminiStatus === "RESOURCE_EXHAUSTED";
}
async function fetchOnce(url, apiKey, body, model) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
	try {
		return await fetch(url, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"x-goog-api-key": apiKey
			},
			body,
			signal: controller.signal
		});
	} catch (e) {
		if (e instanceof Error && e.name === "AbortError") {
			console.error("[Gemini] request timed out", {
				model,
				timeoutMs: TIMEOUT_MS
			});
			throw new Error("The AI request timed out. Please try again.");
		}
		console.error("[Gemini] network error", {
			model,
			message: e instanceof Error ? e.message : String(e)
		});
		throw new Error("Could not reach the Gemini API. Check your internet connection and try again.");
	} finally {
		clearTimeout(timer);
	}
}
function buildHttpError(httpStatus, geminiStatus, detail, model, attempts) {
	if (httpStatus === 400 && /api key/i.test(detail)) return /* @__PURE__ */ new Error(`Gemini rejected the API key (HTTP 400). Check that GEMINI_API_KEY in .env is correct. Details: ${detail}`);
	if (httpStatus === 401 || httpStatus === 403) return /* @__PURE__ */ new Error(`Gemini rejected the API key or this key isn't allowed to use the model (HTTP ${httpStatus}). Check GEMINI_API_KEY in .env and that the Generative Language API is enabled for it. Details: ${detail}`);
	if (httpStatus === 429 || geminiStatus === "RESOURCE_EXHAUSTED") return /* @__PURE__ */ new Error(`Gemini quota or rate limit still reached after ${attempts} attempts (HTTP ${httpStatus}). The free tier has per-minute and per-day limits. Wait and try again, or check your quota at aistudio.google.com. Details: ${detail}`);
	if (httpStatus === 404) return /* @__PURE__ */ new Error(`The model "${model}" was not found or isn't available to your key (HTTP 404). Details: ${detail}`);
	if (httpStatus === 503) return /* @__PURE__ */ new Error(`Gemini is still unavailable after ${attempts} attempts (HTTP 503). The model is under high demand. Please try again in a few minutes. Details: ${detail}`);
	if (httpStatus >= 500) return /* @__PURE__ */ new Error(`Gemini server error (HTTP ${httpStatus}). Details: ${detail}`);
	return /* @__PURE__ */ new Error(`Gemini error (HTTP ${httpStatus}). Details: ${detail}`);
}
async function runAI(system, prompt) {
	const apiKey = processModule.env["GEMINI_API_KEY"]?.trim();
	if (!apiKey) {
		console.error("[Gemini] GEMINI_API_KEY is missing from the environment.");
		throw new Error("GEMINI_API_KEY is not set. Add it to the .env file in the project root and restart the dev server.");
	}
	const model = processModule.env["GEMINI_MODEL"]?.trim() || DEFAULT_MODEL;
	const url = `${GEMINI_BASE}/${encodeURIComponent(model)}:generateContent`;
	const body = JSON.stringify({
		systemInstruction: { parts: [{ text: system }] },
		contents: [{
			role: "user",
			parts: [{ text: prompt }]
		}],
		generationConfig: { temperature: .7 }
	});
	let res = null;
	for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
		res = await fetchOnce(url, apiKey, body, model);
		if (res.ok) break;
		let errBody = {};
		try {
			errBody = await res.json();
		} catch {}
		const geminiStatus = errBody.error?.status ?? "";
		const detail = errBody.error?.message ?? `HTTP ${res.status}`;
		console.error("[Gemini] request failed", {
			attempt: attempt + 1,
			of: 4,
			httpStatus: res.status,
			geminiStatus: geminiStatus || null,
			model,
			message: detail
		});
		if (isRetryable(res.status, geminiStatus) && attempt < MAX_RETRIES) {
			const delay = BASE_DELAY_MS * 2 ** attempt;
			console.error(`[Gemini] temporary error, retrying in ${delay / 1e3}s`, {
				retry: attempt + 1,
				of: MAX_RETRIES
			});
			await sleep(delay);
			continue;
		}
		throw buildHttpError(res.status, geminiStatus, detail, model, attempt + 1);
	}
	if (!res || !res.ok) throw new Error("Gemini request failed. Please try again.");
	const data = await res.json();
	if (data.promptFeedback?.blockReason) {
		console.error("[Gemini] prompt blocked", {
			model,
			blockReason: data.promptFeedback.blockReason
		});
		throw new Error(`Gemini blocked this request (${data.promptFeedback.blockReason}). Try rephrasing your question.`);
	}
	const text = (data.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? "").join("").trim();
	if (!text) {
		const reason = data.candidates?.[0]?.finishReason;
		console.error("[Gemini] empty response", {
			model,
			finishReason: reason ?? null
		});
		throw new Error(reason && reason !== "STOP" ? `Gemini returned no text (reason: ${reason}). Try rephrasing your question.` : "Gemini returned an empty response. Please try again.");
	}
	return text;
}
//#endregion
export { runAI };
