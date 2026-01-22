import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Shield } from 'lucide-react';

export default function LeadershipTeam() {
  const leaders = [
    {
      name: 'Marcus Chen',
      role: 'Founder & Creative Lead',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      verified: true,
    },
    {
      name: 'Elara Vance',
      role: 'Head of Community',
      image:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      verified: false,
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
      <h3 className="font-semibold text-gray-900 text-sm mb-4">Leadership Team</h3>
      <div className="space-y-4">
        {leaders.map((leader, idx) => (
          <div key={idx} className="flex items-center gap-3 group cursor-pointer">
            <Image
              src={leader.image}
              alt={leader.name}
              width={36}
              height={36}
              className="rounded-full ring-2 ring-white group-hover:ring-amber-100 transition-all"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <p className="text-sm font-medium text-gray-900 truncate">{leader.name}</p>
                {leader.verified ? (
                  <ShieldCheck size={12} className="text-amber-500" />
                ) : (
                  <Shield size={12} className="text-blue-500" />
                )}
              </div>
              <p className="text-xs text-gray-500">{leader.role}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-4 py-2 text-xs text-gray-500 hover:text-gray-900 border border-gray-200 hover:bg-gray-50 rounded-md transition-all font-medium">
        View all 8 moderators
      </button>
    </div>
  );
}
