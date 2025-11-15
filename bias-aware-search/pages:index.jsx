import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ResultsGrid from "../components/ResultsGrid";
import { fetchSearch } from "../utils/fetchSearch";
import { generateSummary } from "../utils/generateSummary";


export default function Home() {
const [query, setQuery] = useState("");
const [results, setResults] = useState({});
const [loading, setLoading] = useState(false);


const handleSearch = async () => {
setLoading(true);


const lenses = ["mainstream", "marginalized", "alternative"];
const summaries = {};


for (const lens of lenses) {
const sources = await fetchSearch(query, lens);
summaries[lens] = await generateSummary(query, sources, lens);
}


setResults(summaries);
setLoading(false);
};


return (
<div className="min-h-screen bg-gray-100">
<SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />


{loading && (
<p className="text-center text-lg p-5">Generating perspectives...</p>
)}


{!loading && Object.keys(results).length > 0 && (
<ResultsGrid results={results} />
)}
</div>
);
}