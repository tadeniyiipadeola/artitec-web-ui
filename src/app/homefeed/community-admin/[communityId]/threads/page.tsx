'use client';

export default function ThreadsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Threads Management</h1>
        <p className="text-sm text-gray-500 mt-1 font-light">Moderate and manage community discussions</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Threads Management Coming Soon</h3>
        <p className="text-sm text-gray-500 max-w-md mx-auto">
          Pin, moderate, and delete threads. Manage categories and monitor community discussions.
        </p>
      </div>
    </div>
  );
}
