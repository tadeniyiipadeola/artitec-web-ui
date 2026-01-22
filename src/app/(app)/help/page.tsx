'use client';

import { HelpCircle, BookOpen, MessageCircle, Mail, FileText, Search } from 'lucide-react';
import Link from 'next/link';

export default function HelpPage() {
  const helpCategories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: BookOpen,
      description: 'Learn the basics of using Artitec',
      articles: 5,
      color: 'from-blue-500 to-blue-600',
    },
    {
      id: 'communities',
      title: 'Communities',
      icon: MessageCircle,
      description: 'Manage and participate in communities',
      articles: 8,
      color: 'from-purple-500 to-purple-600',
    },
    {
      id: 'account',
      title: 'Account & Settings',
      icon: FileText,
      description: 'Manage your account and preferences',
      articles: 6,
      color: 'from-emerald-500 to-emerald-600',
    },
  ];

  const faqs = [
    {
      question: 'How do I join a community?',
      answer: 'You can browse communities from the home feed and click "Join" on any community you\'re interested in.',
    },
    {
      question: 'How do I become a community admin?',
      answer: 'Community admins are typically appointed by developers or existing administrators. Contact support for more information.',
    },
    {
      question: 'Can I customize my profile?',
      answer: 'Yes! Go to your profile settings to update your photo, bio, and other personal information.',
    },
    {
      question: 'How do I report inappropriate content?',
      answer: 'Click the three dots menu on any post or comment and select "Report". Our team will review it promptly.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
              <HelpCircle className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Help & Support</h1>
          </div>
          <p className="text-gray-600 mb-6">Get help and learn how to use Artitec</p>

          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for help articles..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm"
            />
          </div>
        </div>

        {/* Help Categories */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Browse by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {helpCategories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.id}
                  href={`/help/${category.id}`}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{category.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{category.description}</p>
                  <p className="text-xs text-gray-500">{category.articles} articles</p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 divide-y divide-gray-200">
            {faqs.map((faq, index) => (
              <div key={index} className="p-6">
                <h3 className="font-semibold text-slate-900 mb-2">{faq.question}</h3>
                <p className="text-sm text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg shadow-sm p-8 text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail size={24} />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">Still need help?</h2>
              <p className="mb-4 text-white/90">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              <button className="px-6 py-2.5 bg-white text-amber-600 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
