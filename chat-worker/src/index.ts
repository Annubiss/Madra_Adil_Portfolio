import { cvText } from "./cv";
import  { siteText, projects, skillsGroup }  from "./portfolioContent"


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
					{ text: body.language === "en" ? "Answer only in English" : "Answer only in Romanian"},
					{ text: `Adil's CV: ${cvText}`},
					{ text: `Adil's site text: ${JSON.stringify(siteText[body.language])}`},
					{ text: `Adil's projects: ${JSON.stringify(projects)}`},
					{ text: `Adil's skills: ${JSON.stringify(skillsGroup)}`}
				]}})
		})
		

		const geminiData = (await geminiResponse.json()) as {
			candidates: { content: { parts: { text: string }[] } }[]; 
		}
		const answer = geminiData.candidates[0].content.parts[0].text	
		return new Response(answer);
	},
} satisfies ExportedHandler<Env>;
