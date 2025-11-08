'use client';


export default function MyQueueSummary({ tickets, onRemove, onClear, formatDate }) {
return (
<div className="border rounded-lg p-4 bg-white">
<div className="flex items-center justify-between">
<h2 className="font-semibold">My Queue</h2>
<span className="text-xs text-gray-500">{tickets.length} selected</span>
</div>


{tickets.length === 0 ? (
<p className="text-sm text-gray-600 mt-2">No tickets in your queue yet.</p>
) : (
<ul className="mt-3 space-y-2">
{tickets.map(t => (
<li key={t.id} className="border rounded p-2">
<div className="flex items-start justify-between gap-3">
<div>
<p className="font-medium text-sm">{t.title}</p>
<p className="text-xs text-gray-500">{t.priority} • {t.status} • {formatDate(t.updatedAt)}</p>
</div>
<button
className="text-red-600 text-sm"
onClick={() => onRemove(t.id)}
>Remove</button>
</div>
</li>)
)}
</ul>
)}


<div className="mt-3">
<button
className="px-3 py-2 rounded bg-gray-200 text-gray-900 disabled:opacity-50"
onClick={onClear}
disabled={tickets.length === 0}
>
Clear Queue
</button>
</div>
</div>
);
}