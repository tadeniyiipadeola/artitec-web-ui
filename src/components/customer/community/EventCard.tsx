'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';
import { CommunityEvent } from '@/types/communityProfile';

interface EventCardProps {
  event: CommunityEvent;
}

export default function EventCard({ event }: EventCardProps) {
  const [isRSVPd, setIsRSVPd] = useState(event.isRSVPd);
  const [attendeeCount, setAttendeeCount] = useState(event.attendeeCount);

  const handleRSVP = () => {
    setIsRSVPd(!isRSVPd);
    setAttendeeCount(isRSVPd ? attendeeCount - 1 : attendeeCount + 1);
  };

  const isUpcoming = event.date >= new Date();
  const isPast = event.date < new Date();

  return (
    <div className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer ${isPast ? 'opacity-75' : ''}`}>
      {/* Event Image */}
      {event.imageURL && (
        <div className="relative h-48 bg-gray-100">
          <Image
            src={event.imageURL}
            alt={event.title}
            fill
            className="object-cover"
          />
          {isPast && (
            <div className="absolute top-3 right-3 bg-gray-900/80 text-white px-3 py-1 rounded-full text-xs font-medium">
              Past Event
            </div>
          )}
        </div>
      )}

      {/* Event Content */}
      <div className="p-5">
        {/* Category Badge */}
        <span className="px-2.5 py-1 rounded-full text-[10px] font-medium border bg-gray-100 text-gray-700 border-gray-200 inline-block mb-3">
          {event.category}
        </span>

        {/* Event Title */}
        <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2">{event.title}</h3>

        {/* Event Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{event.description}</p>

        {/* Event Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Calendar size={16} className="text-gray-400 flex-shrink-0" />
            <span className="font-medium">
              {event.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Clock size={16} className="text-gray-400 flex-shrink-0" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <MapPin size={16} className="text-gray-400 flex-shrink-0" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>

        {/* Organizer & Attendees */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
              <Image
                src={event.organizer.avatar}
                alt={event.organizer.name}
                width={24}
                height={24}
                className="w-full h-full rounded-full object-cover border border-white"
              />
            </div>
            <span className="text-xs text-gray-500">by {event.organizer.name}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Users size={14} />
            <span className="font-medium">{attendeeCount}</span>
            {event.maxAttendees && <span className="text-gray-400">/ {event.maxAttendees}</span>}
          </div>
        </div>

        {/* RSVP Button */}
        {isUpcoming && (
          <button
            onClick={handleRSVP}
            className={`w-full mt-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              isRSVPd
                ? 'bg-gray-900 text-white hover:bg-gray-800'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
            }`}
          >
            {isRSVPd ? 'You\'re Going!' : 'RSVP'}
          </button>
        )}

        {isPast && (
          <div className="w-full mt-4 py-2.5 rounded-lg text-sm font-medium text-center bg-gray-50 text-gray-500 border border-gray-200">
            Event Ended
          </div>
        )}
      </div>
    </div>
  );
}
