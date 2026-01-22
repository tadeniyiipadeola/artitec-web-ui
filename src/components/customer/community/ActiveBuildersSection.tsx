import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface ActiveBuildersSectionProps {
  builders: any[];
}

export default function ActiveBuildersSection({ builders }: ActiveBuildersSectionProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8 overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Active Builders</h3>
            <p className="text-sm text-gray-500 mt-0.5">Community builders and projects</p>
          </div>
          <a
            href="#"
            className="text-sm font-medium text-gray-900 hover:text-gray-700 flex items-center gap-1.5 transition-colors"
          >
            View all
            <ArrowRight size={14} />
          </a>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {builders.map((builder, idx) => (
            <div
              key={idx}
              className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden mb-3">
                  <Image
                    src={builder.image}
                    alt={builder.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-sm font-semibold text-gray-900">{builder.name}</h4>
                <p className="text-xs text-gray-500 mt-1">{builder.project}</p>
                <div className="flex gap-1.5 flex-wrap justify-center mt-3">
                  {builder.tags.map((tag: string, tidx: number) => (
                    <span
                      key={tidx}
                      className="px-2 py-0.5 rounded text-[10px] font-medium bg-white border border-gray-200 text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
