'use client';
};


const handleRemoveFromQueue = (ticketId) => {
setQueue(prev => {
const copy = { ...prev };
delete copy[ticketId];
return copy;
});
};


const handleClearQueue = () => setQueue({});


// Derived visible tickets
const visibleTickets = useMemo(() => {
const s = search.trim().toLowerCase();
return tickets.filter(t => {
const statusOk = filters.status === 'All' || t.status === filters.status;
const priorityOk = filters.priority === 'All' || t.priority === filters.priority;
const searchOk = s === ''
? true
: (t.title?.toLowerCase().includes(s) || t.description?.toLowerCase().includes(s));
return statusOk && priorityOk && searchOk;
});
}, [tickets, filters, search]);


const queuedIds = useMemo(() => Object.keys(queue), [queue]);
const queuedTickets = useMemo(
() => queuedIds.map(id => tickets.find(t => t.id === id)).filter(Boolean),
[queuedIds, tickets]
);


const isEmpty = !loading && !error && visibleTickets.length === 0;


return (
<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
<section className="lg:col-span-3 space-y-4">
<div className="flex flex-col md:flex-row gap-3">
<StatusFilter value={filters.status} onChange={handleStatusChange} />
<PriorityFilter value={filters.priority} onChange={handlePriorityChange} />
<SearchBox value={search} onChange={handleSearchChange} />
</div>


<StatusMessage loading={loading} error={error} isEmpty={isEmpty} />


{!loading && !error && visibleTickets.length > 0 && (
<TicketList
tickets={visibleTickets}
queueMap={queue}
onAddToQueue={handleAddToQueue}
formatDate={formatDate}
/>
)}
</section>


<aside className="lg:col-span-1">
<MyQueueSummary
tickets={queuedTickets}
onRemove={handleRemoveFromQueue}
onClear={handleClearQueue}
formatDate={formatDate}
/>
</aside>
</div>
);
}