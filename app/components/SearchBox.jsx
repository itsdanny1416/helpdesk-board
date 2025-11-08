'use client';


export default function SearchBox({ value, onChange }) {
return (
<input
type="text"
className="border rounded p-2 w-full md:flex-1"
placeholder="Search title or description…"
value={value}
onChange={(e) => onChange(e.target.value)}
/>
);
}