export default function ResultsGrid({ results }) {
return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-5">
{Object.entries(results).map(([lens, summary]) => (
<div key={lens} className="bg-white rounded-2xl p-5 shadow">
<h2 className="font-bold text-xl mb-3">
{lens.toUpperCase()} Perspective
</h2>
<p className="text-sm whitespace-pre-wrap">{summary}</p>
</div>
))}
</div>
);
}