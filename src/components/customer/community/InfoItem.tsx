import React from 'react';

interface InfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  link?: boolean;
}

export default function InfoItem({
  icon,
  label,
  value,
  link = false,
}: InfoItemProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded bg-gray-50 flex items-center justify-center text-gray-400">
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
        {link ? (
          <a href="#" className="text-sm text-amber-600 hover:text-amber-700 hover:underline">
            {value}
          </a>
        ) : (
          <p className="text-sm text-gray-900">{value}</p>
        )}
      </div>
    </div>
  );
}
