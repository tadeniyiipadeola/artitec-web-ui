import Link from 'next/link';
import { Lock } from 'lucide-react';

export default function PublicFeedPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Recent Activity
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Preview the latest updates from communities and builders
        </p>
      </div>

      {/* Limited Content Message */}
      <div className="bg-brand-50 dark:bg-brand-900/20 border-2 border-brand-200 dark:border-brand-800 rounded-lg p-8 text-center mb-8">
        <Lock className="w-12 h-12 text-brand-600 dark:text-brand-400 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
          Sign up for your personalized feed
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
          Get updates from your favorite builders and communities. Like, comment, and
          engage with the real estate community.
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

      {/* Preview Posts */}
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/50 dark:via-gray-900/50 to-gray-100 dark:to-gray-900 rounded-lg flex items-end p-6">
              <Link
                href="/register"
                className="text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 text-sm font-medium"
              >
                Create account to read more →
              </Link>
            </div>
            <div className="blur-sm">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full mr-3"></div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">
                    Builder Name
                  </div>
                  <div className="text-sm text-gray-500">2 hours ago</div>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                Excited to announce our new community opening soon! Check out these
                beautiful floor plans and...
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
