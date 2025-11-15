import axios from "axios";


export async function generateSummary(query, sources, lens) {
const apiKey = process.env.NEXT_PUBLIC_OPENAI_KEY;


const content = sources
.map((src, i) => `Source ${i + 1}: ${src.title} - ${src.url}`)
.join("\n");


const prompt = `You are creating a ${lens} summary for the query: ${query}.
Summarize these sources from that lens. Include citations and note any bias.
Sources:\n${content}`;


const response = await axios.post(
"https://api.openai.com/v1/chat/completions",
{
model: "gpt-4.1",
messages: [{ role: "user", content: prompt }],
temperature: 0.3
},
{
headers: {
Authorization: `Bearer ${apiKey}`,
"Content-Type": "application/json"
}
}
);


return response.data.choices[0].message.content;
}