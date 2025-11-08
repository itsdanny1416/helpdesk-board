'use client';


const OPTIONS = ['All', 'Low', 'Medium', 'High', 'Critical'];


export default function PriorityFilter({ value, onChange }) {
return (
<label className="flex items-center gap-2">
<span className="text-sm font-medium">Priority</span>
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