'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface Tour {
  id: string;
  property: {
    id: string;
    title: string;
    address: string;
    city: string;
    state: string;
    price: number;
    imageUrl?: string;
  };
  builder: {
    id: string;
    name: string;
  };
  salesRep?: {
    id: string;
    name: string;
    phone: string;
    email: string;
  };
  scheduledDate: string;
  scheduledTime: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

interface AvailableSlot {
  date: string;
  times: string[];
}

export default function ToursPage() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const schedulePropertyId = searchParams?.get('schedule');

  const [isLoading, setIsLoading] = useState(true);
  const [tours, setTours] = useState<Tour[]>([]);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);

  // Schedule form state
  const [selectedProperty, setSelectedProperty] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [tourNotes, setTourNotes] = useState('');
  const [availableSlots, setAvailableSlots] = useState<AvailableSlot[]>([]);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (user.role !== 'buyer') {
      router.push(`/homefeed/${user.role}`);
      return;
    }

    loadTours();

    if (schedulePropertyId) {
      setSelectedProperty(schedulePropertyId);
      setShowScheduleModal(true);
      loadAvailableSlots(schedulePropertyId);
    }
  }, [user, router, schedulePropertyId]);

  const loadTours = async () => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/buyer/tours', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to load tours');
      }

      const data = await response.json();
      setTours(data);
    } catch (err) {
      console.error('Error loading tours:', err);
      // Use mock data for now
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const nextWeek = new Date(today);
      nextWeek.setDate(nextWeek.getDate() + 7);
      const lastWeek = new Date(today);
      lastWeek.setDate(lastWeek.getDate() - 7);

      setTours([
        {
          id: '1',
          property: {
            id: '1',
            title: 'Modern Family Home',
            address: '123 Oak Street',
            city: 'Austin',
            state: 'TX',
            price: 425000,
          },
          builder: {
            id: 'b1',
            name: 'Highland Homes',
          },
          salesRep: {
            id: 's1',
            name: 'Sarah Johnson',
            phone: '(555) 123-4567',
            email: 'sarah.j@highlandhomes.com',
          },
          scheduledDate: tomorrow.toISOString().split('T')[0],
          scheduledTime: '10:00 AM',
          status: 'scheduled',
          notes: 'Interested in the floor plan and community amenities',
          createdAt: '2024-12-10',
        },
        {
          id: '2',
          property: {
            id: '2',
            title: 'Luxury Townhouse',
            address: '456 River Road',
            city: 'Round Rock',
            state: 'TX',
            price: 385000,
          },
          builder: {
            id: 'b2',
            name: 'Taylor Morrison',
          },
          salesRep: {
            id: 's2',
            name: 'Mike Chen',
            phone: '(555) 234-5678',
            email: 'mike.c@taylormorrison.com',
          },
          scheduledDate: nextWeek.toISOString().split('T')[0],
          scheduledTime: '2:00 PM',
          status: 'scheduled',
          createdAt: '2024-12-09',
        },
        {
          id: '3',
          property: {
            id: '3',
            title: 'Spacious Corner Lot Home',
            address: '789 Park Avenue',
            city: 'Cedar Park',
            state: 'TX',
            price: 475000,
          },
          builder: {
            id: 'b3',
            name: 'Pulte Homes',
          },
          salesRep: {
            id: 's3',
            name: 'Jessica Brown',
            phone: '(555) 345-6789',
            email: 'jessica.b@pultehomes.com',
          },
          scheduledDate: lastWeek.toISOString().split('T')[0],
          scheduledTime: '3:00 PM',
          status: 'completed',
          notes: 'Great property, loved the backyard',
          createdAt: '2024-12-01',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const loadAvailableSlots = async (propertyId: string) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/properties/${propertyId}/available-slots`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to load available slots');
      }

      const data = await response.json();
      setAvailableSlots(data);
    } catch (err) {
      console.error('Error loading available slots:', err);
      // Use mock data for now
      const today = new Date();
      const slots: AvailableSlot[] = [];

      for (let i = 1; i <= 14; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() + i);
        const dateStr = date.toISOString().split('T')[0];

        slots.push({
          date: dateStr,
          times: ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'],
        });
      }

      setAvailableSlots(slots);
    }
  };

  const handleScheduleTour = async () => {
    if (!selectedProperty || !selectedDate || !selectedTime) {
      return;
    }

    setIsScheduling(true);

    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/buyer/tours', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          propertyId: selectedProperty,
          scheduledDate: selectedDate,
          scheduledTime: selectedTime,
          notes: tourNotes,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to schedule tour');
      }

      // Reload tours
      await loadTours();

      // Reset form
      setShowScheduleModal(false);
      setSelectedProperty('');
      setSelectedDate('');
      setSelectedTime('');
      setTourNotes('');
    } catch (err) {
      console.error('Error scheduling tour:', err);
    } finally {
      setIsScheduling(false);
    }
  };

  const handleCancelTour = async (tourId: string) => {
    if (!confirm('Are you sure you want to cancel this tour?')) {
      return;
    }

    try {
      // TODO: Replace with actual API call
      await fetch(`/api/buyer/tours/${tourId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      setTours(tours.map(t => t.id === tourId ? { ...t, status: 'cancelled' as const } : t));
    } catch (err) {
      console.error('Error cancelling tour:', err);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const filteredTours = tours.filter(tour => {
    const tourDate = new Date(tour.scheduledDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (activeTab === 'upcoming') {
      return tour.status === 'scheduled' && tourDate >= today;
    } else if (activeTab === 'past') {
      return tour.status === 'completed' || (tour.status === 'scheduled' && tourDate < today);
    } else {
      return tour.status === 'cancelled';
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          <p className="mt-4 text-gray-600">Loading tours...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/homefeed/buyer')}
                className="text-gray-600 hover:text-gray-900"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">My Tours</h1>
                <p className="text-sm text-gray-600 mt-1">View and manage your property tours</p>
              </div>
            </div>

            <button
              onClick={() => setShowScheduleModal(true)}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors"
            >
              Schedule Tour
            </button>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'upcoming'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Upcoming ({tours.filter(t => t.status === 'scheduled' && new Date(t.scheduledDate) >= new Date()).length})
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'past'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Past ({tours.filter(t => t.status === 'completed' || (t.status === 'scheduled' && new Date(t.scheduledDate) < new Date())).length})
            </button>
            <button
              onClick={() => setActiveTab('cancelled')}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'cancelled'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Cancelled ({tours.filter(t => t.status === 'cancelled').length})
            </button>
          </div>
        </div>
      </div>

      {/* Tours List */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredTours.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
            <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No {activeTab} tours</h3>
            <p className="mt-2 text-sm text-gray-500">
              {activeTab === 'upcoming' && "You don't have any upcoming tours scheduled."}
              {activeTab === 'past' && "You haven't completed any tours yet."}
              {activeTab === 'cancelled' && "You don't have any cancelled tours."}
            </p>
            {activeTab === 'upcoming' && (
              <button
                onClick={() => setShowScheduleModal(true)}
                className="mt-6 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors"
              >
                Schedule Your First Tour
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTours.map((tour) => (
              <div key={tour.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start space-x-4">
                      {/* Property Image Placeholder */}
                      <div className="w-24 h-24 flex-shrink-0 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg"></div>

                      {/* Tour Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{tour.property.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {tour.property.address}, {tour.property.city}, {tour.property.state}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {formatDate(tour.scheduledDate)}
                          </span>
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {tour.scheduledTime}
                          </span>
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            {tour.builder.name}
                          </span>
                        </div>

                        {tour.salesRep && (
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                            <span className="flex items-center">
                              <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                              {tour.salesRep.name}
                            </span>
                            <span className="flex items-center">
                              <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                              </svg>
                              {tour.salesRep.phone}
                            </span>
                          </div>
                        )}

                        {tour.notes && (
                          <p className="text-sm text-gray-600 bg-gray-50 rounded p-2 mt-2">
                            <span className="font-medium">Notes:</span> {tour.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col items-end space-y-2 ml-4">
                    <p className="text-xl font-bold text-amber-600">{formatCurrency(tour.property.price)}</p>

                    {tour.status === 'scheduled' && new Date(tour.scheduledDate) >= new Date() && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => router.push(`/property/${tour.property.id}`)}
                          className="px-4 py-2 bg-white border border-gray-300 hover:border-amber-600 hover:text-amber-600 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                        >
                          View Property
                        </button>
                        <button
                          onClick={() => handleCancelTour(tour.id)}
                          className="px-4 py-2 bg-red-50 border border-red-200 hover:bg-red-100 text-red-700 text-sm font-medium rounded-lg transition-colors"
                        >
                          Cancel Tour
                        </button>
                      </div>
                    )}

                    {tour.status === 'completed' && (
                      <button
                        onClick={() => router.push(`/property/${tour.property.id}`)}
                        className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        View Property
                      </button>
                    )}

                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      tour.status === 'scheduled'
                        ? 'bg-green-100 text-green-700'
                        : tour.status === 'completed'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {tour.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Schedule Tour Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Schedule a Tour</h2>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Date Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                <div className="grid grid-cols-7 gap-2">
                  {availableSlots.slice(0, 14).map((slot) => (
                    <button
                      key={slot.date}
                      onClick={() => setSelectedDate(slot.date)}
                      className={`p-2 rounded-lg border-2 text-sm transition-colors ${
                        selectedDate === slot.date
                          ? 'border-amber-600 bg-amber-50 text-amber-700 font-semibold'
                          : 'border-gray-200 hover:border-amber-300'
                      }`}
                    >
                      <div className="text-xs text-gray-500">
                        {new Date(slot.date).toLocaleDateString('en-US', { weekday: 'short' })}
                      </div>
                      <div className="font-semibold">
                        {new Date(slot.date).getDate()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              {selectedDate && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Time</label>
                  <div className="grid grid-cols-4 gap-2">
                    {availableSlots.find(s => s.date === selectedDate)?.times.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 rounded-lg border-2 text-sm transition-colors ${
                          selectedTime === time
                            ? 'border-amber-600 bg-amber-50 text-amber-700 font-semibold'
                            : 'border-gray-200 hover:border-amber-300'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={tourNotes}
                  onChange={(e) => setTourNotes(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="Any specific areas you want to see or questions you have..."
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end space-x-3">
              <button
                onClick={() => setShowScheduleModal(false)}
                className="px-6 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleScheduleTour}
                disabled={!selectedDate || !selectedTime || isScheduling}
                className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isScheduling ? 'Scheduling...' : 'Schedule Tour'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
