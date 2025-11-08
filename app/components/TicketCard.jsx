'use client';


export default function TicketCard({ ticket, isQueued, onAddToQueue, formatDate }) {
return (
<div className="border rounded-lg p-4 shadow-sm bg-white">
<div className="flex items-start justify-between gap-3">
<h3 className="font-semibold text-lg">{ticket.title}</h3>
<span className="text-xs text-gray-500">{formatDate(ticket.updatedAt)}</span>
</div>
<p className="text-sm text-gray-700 mt-1">{ticket.description}</p>


<div className="mt-3 grid grid-cols-2 gap-2 text-sm">
<div><span className="font-medium">Priority:</span> {ticket.priority}</div>
<div><span className="font-medium">Status:</span> {ticket.status}</div>
<div><span className="font-medium">Assignee:</span> {ticket.assignee}</div>
<div><span className="font-medium">ID:</span> {ticket.id}</div>
</div>


<div className="mt-4">
<button
className="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
onClick={onAddToQueue}
disabled={isQueued}
>
{isQueued ? 'In My Queue' : 'Add to My Queue'}
</button>
{isQueued && (
<p className="text-xs text-gray-500 mt-2">This ticket is already in your queue.</p>
)}
</div>
</div>
);
}