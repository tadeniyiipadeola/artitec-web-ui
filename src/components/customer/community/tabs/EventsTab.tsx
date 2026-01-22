'use client';

import { CommunityEvent } from '@/types/communityProfile';
import { FilterButton, EventCard } from '@/components/customer/community';
import { Calendar } from 'lucide-react';

interface EventsTabProps {
  events: CommunityEvent[];
  eventFilter: string;
  setEventFilter: (filter: string) => void;
}

export default function EventsTab({
  events,
  eventFilter,
  setEventFilter,
}: EventsTabProps) {
  const filteredEvents = events
    .filter(event => {
      const now = new Date();
      const eventDate = event.date;

      if (eventFilter === 'upcoming') {
        return eventDate >= now;
      } else if (eventFilter === 'past') {
        return eventDate < now;
      }
      return true;
    })
    .sort((a, b) => {
      // Sort by date
      if (eventFilter === 'past') {
        return b.date.getTime() - a.date.getTime(); // Most recent first for past events
      }
      return a.date.getTime() - b.date.getTime(); // Soonest first for upcoming
    });

  return (
    <div className="max-w-6xl mx-auto pb-12">
      {/* Filter Bar */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">Events</h3>
          <p className="text-sm text-gray-500 mt-0.5">Community events and activities</p>
        </div>
        <div className="p-5">
          <div className="flex gap-2">
            <FilterButton
              active={eventFilter === 'upcoming'}
              onClick={() => setEventFilter('upcoming')}
            >
              Upcoming
            </FilterButton>
            <FilterButton
              active={eventFilter === 'past'}
              onClick={() => setEventFilter('past')}
            >
              Past
            </FilterButton>
            <FilterButton
              active={eventFilter === 'all'}
              onClick={() => setEventFilter('all')}
            >
              All
            </FilterButton>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {/* No Results */}
      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">No events found</h3>
          <p className="text-sm text-gray-500">
            {eventFilter === 'upcoming' ? 'No upcoming events scheduled' : 'No past events to display'}
          </p>
        </div>
      )}
    </div>
  );
}
