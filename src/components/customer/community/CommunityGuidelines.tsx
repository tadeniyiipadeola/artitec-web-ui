import React from 'react';

interface CommunityGuidelinesProps {
  guidelines: any[];
}

export default function CommunityGuidelines({ guidelines }: CommunityGuidelinesProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-900">Community Guidelines</h3>
        <p className="text-sm text-gray-500 mt-0.5">Rules and expectations for members</p>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guidelines.map((guideline, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-gray-100 text-gray-700 flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">{guideline.title}</h4>
                <p className="text-sm text-gray-500 mt-1 leading-relaxed">{guideline.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
