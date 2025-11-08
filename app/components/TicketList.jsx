'use client';


import TicketCard from './TicketCard';


export default function TicketList({ tickets, queueMap, onAddToQueue, formatDate }) {
return (
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
{tickets.map((t) => (
<TicketCard
key={t.id}
ticket={t}
isQueued={!!queueMap[t.id]}
onAddToQueue={() => onAddToQueue(t.id)}
formatDate={formatDate}
/>
))}
</div>
);
}