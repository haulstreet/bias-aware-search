import axios from "axios";


export async function fetchSearch(query, lens) {
const apiKey = process.env.NEXT_PUBLIC_TAVILY_KEY;
const url = "https://api.tavily.com/search";


const topicFilters = {
mainstream: ["NYTimes", "BBC", "Reuters"],
marginalized: ["ACLU", "Equal Justice Initiative", "ProPublica", "Colorlines"],
alternative: ["Cato Institute", "Heritage Foundation", "Brookings"]
};


const filters = topicFilters[lens] || [];


const response = await axios.post(url, {
api_key: apiKey,
query: query,
include_domains: filters,
n_tokens: 2048
});


return response.data.results || [];
}