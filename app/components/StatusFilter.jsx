'use client';


const OPTIONS = ['All', 'Open', 'In Progress', 'On Hold', 'Resolved'];


export default function StatusFilter({ value, onChange }) {
return (
<label className="flex items-center gap-2">
<span className="text-sm font-medium">Status</span>
<select
className="border rounded p-2"
value={value}
onChange={(e) => onChange(e.target.value)}
>
{OPTIONS.map(o => (
<option key={o} value={o}>{o}</option>
))}
</select>
</label>
);
}