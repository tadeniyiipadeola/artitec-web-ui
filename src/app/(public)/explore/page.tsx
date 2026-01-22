import Link from 'next/link';
import { Lock } from 'lucide-react';

export default function PublicExplorePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Explore Communities
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Preview available communities and builders
        </p>
      </div>

      {/* Limited Content Message */}
      <div className="bg-brand-50 dark:bg-brand-900/20 border-2 border-brand-200 dark:border-brand-800 rounded-lg p-8 text-center mb-8">
        <Lock className="w-12 h-12 text-brand-600 dark:text-brand-400 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
          Sign up to unlock full access
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
          Create a free account to browse all communities, save favorites, and contact
          builders
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/register"
            className="px-6 py-3 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-medium"
          >
            Sign Up Free
          </Link>
          <Link
            href="/login"
            className="px-6 py-3 bg-white dark:bg-gray-800 text-brand-600 dark:text-brand-400 border-2 border-brand-600 dark:border-brand-400 rounded-lg hover:bg-brand-50 dark:hover:bg-gray-700 transition-colors font-medium"
          >
            Log In
          </Link>
        </div>
      </div>

      {/* Preview Content */}
      <div className="grid md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 relative opacity-60"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent rounded-lg flex items-end p-6">
              <Link
                href="/register"
                className="text-white hover:text-brand-200 text-sm font-medium"
              >
                Sign up to view →
              </Link>
            </div>
            <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 blur-sm">
              Example Community
            </h3>
            <p className="text-gray-600 dark:text-gray-300 blur-sm">
              Located in a great area...
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
