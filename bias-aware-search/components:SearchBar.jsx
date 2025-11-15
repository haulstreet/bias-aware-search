export default function SearchBar({ query, setQuery, onSearch }) {
return (
<div className="flex gap-3 p-4 w-full max-w-3xl mx-auto">
<input
value={query}
onChange={(e) => setQuery(e.target.value)}
placeholder="Search about a social issue..."
className="w-full p-3 border rounded-xl shadow"
/>
<button
onClick={onSearch}
className="px-5 py-3 rounded-xl bg-blue-600 text-white shadow"
>
Search
</button>
</div>
);
}