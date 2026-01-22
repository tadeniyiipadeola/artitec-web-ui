import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white dark:from-gray-900 dark:to-gray-800 py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              The Future of Real Estate
              <span className="block text-brand-600 dark:text-brand-400">
                Connections
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Connect buyers, builders, and communities on one powerful platform.
              Discover your dream home or showcase your properties with ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="inline-flex items-center justify-center px-8 py-3 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-lg font-semibold"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center px-8 py-3 bg-white dark:bg-gray-800 text-brand-600 dark:text-brand-400 border-2 border-brand-600 dark:border-brand-400 rounded-lg hover:bg-brand-50 dark:hover:bg-gray-700 transition-colors text-lg font-semibold"
              >
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-brand-600 dark:text-brand-400 mb-2">
                10,000+
              </div>
              <div className="text-gray-600 dark:text-gray-300">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-600 dark:text-brand-400 mb-2">
                500+
              </div>
              <div className="text-gray-600 dark:text-gray-300">Communities</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-600 dark:text-brand-400 mb-2">
                1,000+
              </div>
              <div className="text-gray-600 dark:text-gray-300">Builders</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-600 dark:text-brand-400 mb-2">
                $2B+
              </div>
              <div className="text-gray-600 dark:text-gray-300">Properties Listed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Powerful features for buyers, builders, and communities
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                For Buyers
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Search, save, and connect with builders. Find your dream home with ease.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🏗️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                For Builders
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Showcase communities, manage inventory, and connect with qualified buyers.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🌆</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                For Communities
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Create stunning profiles, market your community, and track performance.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/features"
              className="inline-flex items-center text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-semibold"
            >
              View All Features
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-600 dark:bg-brand-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-brand-100 mb-8">
            Join thousands of users finding their dream homes on Artitec
          </p>
          <Link
            href="/register"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-brand-600 rounded-lg hover:bg-brand-50 transition-colors text-lg font-semibold"
          >
            Sign Up Free Today
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
