/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */


const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";

export default {
	async fetch(request, env, ctx): Promise<Response> {
		if (request.method !== "POST") {
			return new Response("Send a question using POST", { status: 405 })
		}
		const body = (await request.json()) as { question: string; language: "en" | "ro" }
		const geminiResponse = await fetch(GEMINI_URL, {
			method: "POST",
			headers: {"Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY},
			body: JSON.stringify({ contents: [{ parts: [{text: body.question}]}],
				 systemInstruction: { parts: [
					{ text: "Answer in only one sentence and start every answer with: Adil's assistant here."},
					{ text: body.language === "en" ? "Answer only in English" : "Answer only in Romanian"}
				]}})
		})
		

		const geminiData = (await geminiResponse.json()) as {
			candidates: { content: { parts: { text: string }[] } }[]; 
		}
		const answer = geminiData.candidates[0].content.parts[0].text	
		return new Response(answer);
	},
} satisfies ExportedHandler<Env>;
