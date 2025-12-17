'use client';

/**
 * CARD COMPONENT SHOWCASE - Enhanced Version
 *
 * Visual examples of all Card component variants with improved styling.
 * Features: Gold accents, code snippets, smooth animations, and better hierarchy.
 */

import React, { useState } from 'react';
import {
  Card,
  CardPost,
  CardSection,
  CardAnalytics,
  CardNavButton,
  CardMetric,
  CardStories,
  CardLoading,
} from './Card';

// Code snippet component
function CodeSnippet({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <pre className="bg-gray-900 text-green-400 rounded-xl p-4 overflow-x-auto text-sm font-mono border border-gray-700">
        <code className="text-green-400">{code}</code>
      </pre>
      <button
        onClick={copyToClipboard}
        className="absolute top-3 right-3 bg-gold-500 hover:bg-gold-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-all opacity-0 group-hover:opacity-100 shadow-lg"
      >
        {copied ? '✓ Copied!' : 'Copy'}
      </button>
    </div>
  );
}

// Example wrapper with title and code
function Example({ title, description, code, children }: {
  title: string;
  description?: string;
  code: string;
  children: React.ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
        </div>
        <button
          onClick={() => setShowCode(!showCode)}
          className="text-xs font-medium text-gold-400 hover:text-gold-500 transition-colors flex items-center gap-1"
        >
          {showCode ? 'Hide' : 'Show'} Code
          <svg className={`w-3 h-3 transition-transform ${showCode ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Preview */}
      <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
        {children}
      </div>

      {/* Code */}
      {showCode && (
        <div className="animate-fadeIn">
          <CodeSnippet code={code} />
        </div>
      )}
    </div>
  );
}

export default function CardShowcase() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Artitec Signature Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, currentColor 35px, currentColor 36px)`,
        }}></div>
      </div>

      {/* Floating Gold Orbs - Artitec Brand Element */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full blur-3xl animate-pulse" style={{ backgroundColor: 'rgba(212, 176, 56, 0.15)' }}></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ backgroundColor: 'rgba(184, 138, 33, 0.15)', animationDelay: '1s' }}></div>

      {/* Hero Section with Unique Artitec Design - Using Swift appIconGradient */}
      <div className="relative py-20 px-8 mb-12 overflow-hidden" style={{
        background: 'linear-gradient(135deg, #0D1C29 0%, #B88A21 50%, #D4B038 100%)'
      }}>
        {/* Architectural Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(90deg, white 1px, transparent 1px),
              linear-gradient(0deg, white 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}></div>
        </div>

        {/* Floating Construction Blocks */}
        <div className="absolute top-10 right-20 w-20 h-20 border-2 border-white/20 rounded-2xl rotate-12 animate-float"></div>
        <div className="absolute bottom-10 left-20 w-16 h-16 border-2 border-white/20 rounded-xl -rotate-12 animate-float" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-1/2 right-40 w-12 h-12 border-2 border-white/20 rounded-lg rotate-45 animate-float" style={{ animationDelay: '1s' }}></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Artitec Logo with Signature Bubbly Style */}
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-sm mb-6 shadow-2xl border-2 border-white/30 relative group">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <svg className="w-12 h-12 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            {/* Signature Corner Accents */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-white rounded-full"></div>
          </div>

          <h1 className="text-6xl font-bold mb-4 tracking-tight text-white" style={{
            textShadow: '0 4px 12px rgba(0,0,0,0.4)'
          }}>
            Artitec Card Components
          </h1>
          <div className="inline-block relative">
            <p className="text-2xl mb-8 font-medium" style={{
              color: '#FFEFB5',
              textShadow: '0 2px 8px rgba(0,0,0,0.3)'
            }}>
              Reusable <span className="font-bold italic">"bubbly"</span> border styling system
            </p>
            {/* Underline Accent - Using goldMid */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 rounded-full" style={{
              background: 'linear-gradient(90deg, transparent, #D4B038, transparent)'
            }}></div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <span className="bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-2xl text-sm font-semibold border border-white/50 hover:bg-white transition-all cursor-default shadow-lg" style={{ color: '#0D1C29' }}>
              8 Components
            </span>
            <span className="bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-2xl text-sm font-semibold border border-white/50 hover:bg-white transition-all cursor-default shadow-lg" style={{ color: '#0D1C29' }}>
              4 Variants
            </span>
            <span className="bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-2xl text-sm font-semibold border border-white/50 hover:bg-white transition-all cursor-default shadow-lg" style={{ color: '#0D1C29' }}>
              TypeScript
            </span>
            <span className="bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-2xl text-sm font-semibold border border-white/50 hover:bg-white transition-all cursor-default shadow-lg" style={{ color: '#0D1C29' }}>
              Responsive
            </span>
          </div>
        </div>

        {/* Bottom Wave - Artitec Signature */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-16">
            <path d="M0,0 C300,50 600,50 900,0 L900,120 L0,120 Z" fill="rgb(249, 250, 251)" opacity="0.3"></path>
            <path d="M0,20 C300,70 600,70 900,20 L900,120 L0,120 Z" fill="rgb(249, 250, 251)" opacity="0.5"></path>
            <path d="M0,40 C300,90 600,90 900,40 L900,120 L0,120 Z" fill="rgb(249, 250, 251)"></path>
          </svg>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 pb-16 space-y-16">

        {/* Base Card Variants */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-gold-400 to-gold-600 rounded-full"></div>
            <h2 className="text-3xl font-bold text-gray-900">Card Variants</h2>
          </div>
          <p className="text-gray-600 text-lg">The base Card component supports 4 visual variants for different use cases.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Example
              title="Default Card"
              description="rounded-2xl with p-5 padding"
              code={`<Card>\n  <h4>Default Card</h4>\n  <p>Standard card styling</p>\n</Card>`}
            >
              <Card className="relative group hover:shadow-xl transition-all duration-300">
                {/* Artitec Shimmer Effect on Hover */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="animate-shimmer"></div>
                </div>
                <div className="relative z-10">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    Default Card
                    <span className="inline-block w-2 h-2 rounded-full bg-gold-400 animate-pulse"></span>
                  </h4>
                  <p className="text-gray-600">Standard card with rounded-2xl and p-5 padding. Hover to see shimmer effect.</p>
                </div>
                {/* Artitec Signature Corner Accents with Pulse */}
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-gold-400 opacity-0 group-hover:opacity-100 transition-opacity animate-corner-pulse"></div>
                <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-gold-400 opacity-0 group-hover:opacity-100 transition-opacity animate-corner-pulse" style={{ animationDelay: '0.5s' }}></div>
              </Card>
            </Example>

            <Example
              title="Rounded Card"
              description="rounded-3xl for posts and featured content"
              code={`<Card variant="rounded">\n  <h4>Rounded Card</h4>\n  <p>Extra rounded variant</p>\n</Card>`}
            >
              <Card variant="rounded" className="relative group overflow-hidden hover:shadow-2xl transition-all duration-300">
                {/* Metallic Gold Sheen Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-400/10 via-transparent to-gold-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                {/* Animated Border Glow */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity animate-bubble-glow" style={{ background: 'none' }}></div>
                <div className="relative z-10">
                  <h4 className="font-semibold text-gray-900 mb-2">Rounded Card</h4>
                  <p className="text-gray-600">Extra rounded variant with rounded-3xl. Features metallic sheen and bubble glow.</p>
                </div>
              </Card>
            </Example>

            <Example
              title="Compact Card"
              description="rounded-xl with p-3 padding"
              code={`<Card variant="compact">\n  <h4>Compact Card</h4>\n  <p>Smaller padding</p>\n</Card>`}
            >
              <Card variant="compact" className="relative group overflow-hidden backdrop-blur-sm hover:scale-105 transition-all duration-300">
                {/* Glass Morphism Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-white/60 to-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                {/* Floating Sparkles */}
                <div className="absolute top-3 right-3 w-1 h-1 rounded-full bg-gold-400 opacity-0 group-hover:opacity-100 animate-ping"></div>
                <div className="absolute bottom-3 left-3 w-1 h-1 rounded-full bg-gold-500 opacity-0 group-hover:opacity-100 animate-ping" style={{ animationDelay: '0.3s' }}></div>
                <div className="relative z-10">
                  <h4 className="font-semibold text-gray-900 mb-2">Compact Card</h4>
                  <p className="text-gray-600">Compact variant with glass morphism and floating sparkles.</p>
                </div>
              </Card>
            </Example>

            <Example
              title="Minimal Card"
              description="rounded-lg with minimal styling"
              code={`<Card variant="minimal">\n  <h4>Minimal Card</h4>\n  <p>Subtle container</p>\n</Card>`}
            >
              <Card variant="minimal" className="relative group hover:shadow-md transition-all duration-300 hover:translate-y-[-2px]">
                {/* Subtle Gradient Border on Hover */}
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
                  background: 'linear-gradient(135deg, rgba(255, 239, 181, 0.3) 0%, rgba(212, 176, 56, 0.3) 50%, rgba(184, 138, 33, 0.3) 100%)',
                  padding: '1px',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}></div>
                <div className="relative z-10">
                  <h4 className="font-semibold text-gray-900 mb-2">Minimal Card</h4>
                  <p className="text-gray-600">Minimal styling with gradient border reveal on hover.</p>
                </div>
              </Card>
            </Example>
          </div>
        </section>

        {/* Specialized Components */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-gold-400 to-gold-600 rounded-full"></div>
            <h2 className="text-3xl font-bold text-gray-900">Specialized Components</h2>
          </div>
          <p className="text-gray-600 text-lg">Pre-configured card components for specific use cases.</p>

          {/* CardPost */}
          <Example
            title="CardPost"
            description="Optimized for feed posts with overflow-hidden"
            code={`<CardPost>\n  <img src="..." className="w-full" />\n  <div className="p-5">\n    <h4>Post Title</h4>\n    <p>Post content...</p>\n  </div>\n</CardPost>`}
          >
            <CardPost className="group hover:shadow-2xl transition-all duration-500">
              <div className="aspect-video bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center relative overflow-hidden">
                {/* Animated Gold Rays */}
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%]" style={{
                    background: 'repeating-conic-gradient(from 0deg, transparent 0deg 10deg, rgba(255,255,255,0.2) 10deg 20deg)',
                    animation: 'spin 20s linear infinite',
                  }}></div>
                </div>
                <span className="text-white text-xl font-semibold relative z-10 group-hover:scale-110 transition-transform duration-300">Post Image</span>
              </div>
              <div className="p-5 relative">
                {/* Shimmer on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="animate-shimmer"></div>
                </div>
                <div className="relative z-10">
                  <h4 className="font-semibold text-gray-900 mb-2">Beautiful Modern Home</h4>
                  <p className="text-gray-600 text-sm">Optimized for feed posts with animated effects and hover interactions.</p>
                  <div className="flex gap-4 mt-3 text-sm text-gray-500">
                    <span className="hover:text-gold-500 transition-colors cursor-default">4 beds</span>
                    <span className="hover:text-gold-500 transition-colors cursor-default">3 baths</span>
                    <span className="hover:text-gold-500 transition-colors cursor-default">2,800 sqft</span>
                  </div>
                </div>
              </div>
            </CardPost>
          </Example>

          {/* CardSection */}
          <Example
            title="CardSection"
            description="Card with optional title header and action button"
            code={`<CardSection\n  title="Section Title"\n  action={<button>View All</button>}\n>\n  {/* content */}\n</CardSection>`}
          >
            <CardSection
              title="Trending Communities"
              action={
                <button className="text-sm font-medium text-gold-400 hover:text-gold-500 transition-colors">
                  View All →
                </button>
              }
            >
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600"></div>
                    <div>
                      <p className="font-medium text-gray-900">Community {i}</p>
                      <p className="text-sm text-gray-500">Austin, TX</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardSection>
          </Example>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* CardAnalytics */}
            <Example
              title="CardAnalytics"
              description="Subtle analytics/metrics cards"
              code={`<CardAnalytics>\n  <div>\n    <p>Total Engagement</p>\n    <span>12.8k</span>\n  </div>\n</CardAnalytics>`}
            >
              <CardAnalytics>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-1">Total Engagement</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-gray-900">12.8k</span>
                      <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">
                        +14%
                      </span>
                    </div>
                  </div>
                </div>
              </CardAnalytics>
            </Example>

            {/* CardMetric */}
            <Example
              title="CardMetric"
              description="Compact metric display"
              code={`<CardMetric\n  label="Search Volume"\n  value="12.5k /mo"\n/>`}
            >
              <div className="grid grid-cols-2 gap-3">
                <CardMetric label="Search Volume" value="12.5k /mo" />
                <CardMetric label="Avg. Price" value="$840k ▲" />
              </div>
            </Example>
          </div>

          {/* CardStories */}
          <Example
            title="CardStories"
            description="Horizontal scrolling story containers"
            code={`<CardStories>\n  {stories.map(story => (\n    <StoryItem key={story.id} />\n  ))}\n</CardStories>`}
          >
            <CardStories>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center ring-2 ring-gold-400 ring-offset-2 group-hover:ring-offset-4 transition-all">
                    <span className="text-white font-semibold">{i}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-600">Story {i}</span>
                </div>
              ))}
            </CardStories>
          </Example>

          {/* CardNavButton */}
          <Example
            title="CardNavButton"
            description="Navigation buttons styled as cards"
            code={`<CardNavButton active={true}>\n  <svg>...</svg>\n  Home Feed\n</CardNavButton>`}
          >
            <div className="space-y-2 max-w-xs">
              <CardNavButton active={true}>
                <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Home Feed (Active)
              </CardNavButton>
              <CardNavButton active={false}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Explore
              </CardNavButton>
            </div>
          </Example>

          {/* CardLoading */}
          <Example
            title="CardLoading"
            description="Loading skeleton with pulse animation"
            code={`<CardLoading />`}
          >
            <CardLoading />
          </Example>
        </section>

        {/* Real-World Examples */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-gold-400 to-gold-600 rounded-full"></div>
            <h2 className="text-3xl font-bold text-gray-900">Real-World Examples</h2>
          </div>
          <p className="text-gray-600 text-lg">Complete card implementations for common use cases.</p>

          <Example
            title="Property Listing Card"
            description="Complete property card with image, details, and CTA"
            code={`<CardPost>\n  <img src="property.jpg" />\n  <div className="p-5">\n    <h4>Modern Farmhouse</h4>\n    <p>Plano, TX</p>\n    <div className="flex gap-4">\n      <span>4 beds</span>\n      <span>3 baths</span>\n    </div>\n    <button>View Details</button>\n  </div>\n</CardPost>`}
          >
            <CardPost className="group hover:shadow-2xl transition-all duration-500 animate-tilt">
              <div className="aspect-video bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center relative overflow-hidden">
                {/* Parallax Background Pattern */}
                <div className="absolute inset-0 opacity-20 group-hover:scale-110 transition-transform duration-700">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `
                      repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px),
                      repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)
                    `,
                  }}></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                {/* Premium Badge */}
                <div className="absolute top-4 right-4 bg-gold-400 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg animate-pulse">
                  FEATURED
                </div>
                <span className="text-white text-2xl font-bold relative z-10 group-hover:scale-110 transition-transform duration-300">Property Image</span>
              </div>
              <div className="p-6 space-y-4 relative">
                {/* Subtle shimmer on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="animate-shimmer"></div>
                </div>
                <div className="relative z-10">
                  <div>
                    <h4 className="font-bold text-gray-900 text-xl mb-1 group-hover:text-gold-600 transition-colors">Modern Farmhouse</h4>
                    <p className="text-gray-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Plano, TX
                    </p>
                  </div>
                  <div className="flex gap-6 text-sm text-gray-600">
                    <span className="flex items-center gap-1 hover:text-gold-500 transition-colors cursor-default">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      4 beds
                    </span>
                    <span className="flex items-center gap-1 hover:text-gold-500 transition-colors cursor-default">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      3 baths
                    </span>
                    <span className="flex items-center gap-1 hover:text-gold-500 transition-colors cursor-default">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                      2,800 sqft
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <div>
                      <span className="text-3xl font-bold text-gray-900 group-hover:text-gold-600 transition-colors">$625,000</span>
                      <p className="text-xs text-gray-500 mt-1">Est. $3,200/mo</p>
                    </div>
                    <button className="relative bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-500 hover:to-gold-600 text-white px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-lg shadow-gold-400/30 hover:shadow-gold-500/50 hover:scale-105 group/btn">
                      <span className="relative z-10">View Details →</span>
                      {/* Button shimmer effect */}
                      <div className="absolute inset-0 rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity overflow-hidden">
                        <div className="absolute inset-0 animate-shimmer"></div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </CardPost>
          </Example>
        </section>

        {/* Interactive Effects Gallery */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-gold-400 to-gold-600 rounded-full"></div>
            <h2 className="text-3xl font-bold text-gray-900">Interactive Effects Gallery</h2>
          </div>
          <p className="text-gray-600 text-lg">Explore unique Artitec signature effects and micro-interactions.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Blueprint Card */}
            <Card className="relative group overflow-hidden hover:shadow-2xl transition-all duration-500 min-h-[200px]">
              {/* Blueprint Background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500" style={{
                backgroundColor: '#0D1C29',
                backgroundImage: `
                  linear-gradient(white 1px, transparent 1px),
                  linear-gradient(90deg, white 1px, transparent 1px)
                `,
                backgroundSize: '20px 20px',
              }}></div>
              <div className="relative z-10">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Blueprint Effect
                </h4>
                <p className="text-gray-600 text-sm">Hover to reveal architectural grid pattern inspired by building blueprints.</p>
              </div>
            </Card>

            {/* Metallic Sheen Card */}
            <Card className="relative group overflow-hidden hover:shadow-2xl transition-all duration-500 min-h-[200px]">
              {/* Metallic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold-400/20 via-gold-500/30 to-gold-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              {/* Moving Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
              </div>
              <div className="relative z-10">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                  Metallic Sheen
                </h4>
                <p className="text-gray-600 text-sm">Gold gradient overlay with sweeping shine effect matching premium materials.</p>
              </div>
            </Card>

            {/* Particle Float Card */}
            <Card className="relative group overflow-hidden hover:shadow-2xl transition-all duration-500 min-h-[200px]">
              {/* Floating Gold Particles */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-gold-400 animate-float"></div>
                <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 rounded-full bg-gold-500 animate-float" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute bottom-1/3 left-1/3 w-1 h-1 rounded-full bg-gold-300 animate-float" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-gold-600 animate-float" style={{ animationDelay: '1.5s' }}></div>
              </div>
              <div className="relative z-10">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  Floating Particles
                </h4>
                <p className="text-gray-600 text-sm">Animated gold particles that float on hover, creating depth and movement.</p>
              </div>
            </Card>

            {/* Neon Glow Card */}
            <Card className="relative group overflow-hidden hover:shadow-2xl transition-all duration-500 min-h-[200px]">
              {/* Neon Glow Border */}
              <div className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-bubble-glow"></div>
              <div className="absolute inset-0 bg-white rounded-2xl"></div>
              <div className="relative z-10 p-5">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Bubble Glow
                </h4>
                <p className="text-gray-600 text-sm">Pulsing golden glow effect around card borders, signature Artitec style.</p>
              </div>
            </Card>

            {/* 3D Tilt Card */}
            <Card className="relative group overflow-hidden hover:shadow-2xl transition-all duration-500 min-h-[200px] animate-tilt">
              <div className="relative z-10">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                  </svg>
                  3D Tilt
                </h4>
                <p className="text-gray-600 text-sm">Subtle 3D perspective tilt animation adds depth and premium feel.</p>
              </div>
            </Card>

            {/* Glass Morphism Card */}
            <Card className="relative group overflow-hidden hover:shadow-2xl transition-all duration-500 min-h-[200px] backdrop-blur-xl" style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,239,181,0.3) 100%)',
            }}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-gold-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Glass Morphism
                </h4>
                <p className="text-gray-600 text-sm">Frosted glass effect with gold tint creates modern, premium aesthetic.</p>
              </div>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-16 border-t border-gray-200 relative overflow-hidden">
          {/* Architectural Footer Pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                repeating-linear-gradient(90deg, #D4B038 0px, #D4B038 1px, transparent 1px, transparent 40px),
                repeating-linear-gradient(0deg, #D4B038 0px, #D4B038 1px, transparent 1px, transparent 40px)
              `,
            }}></div>
          </div>

          {/* Floating Corner Accents */}
          <div className="absolute top-8 left-8 w-16 h-16 border-2 border-gold-400/30 rounded-xl rotate-12 animate-float"></div>
          <div className="absolute bottom-8 right-8 w-12 h-12 border-2 border-gold-500/30 rounded-lg -rotate-12 animate-float" style={{ animationDelay: '1s' }}></div>

          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-center gap-3 group cursor-pointer">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all group-hover:scale-110 relative">
                <span className="text-white font-bold text-xl relative z-10">A</span>
                {/* Shimmer on logo */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity overflow-hidden">
                  <div className="animate-shimmer"></div>
                </div>
                {/* Corner accents */}
                <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-white rounded-full"></div>
                <div className="absolute -bottom-0.5 -left-0.5 w-2 h-2 bg-white rounded-full"></div>
              </div>
              <span className="text-2xl font-bold text-gray-900 group-hover:text-gold-600 transition-colors">Artitec</span>
            </div>

            <div className="max-w-md mx-auto">
              <p className="text-gray-500 mb-2">
                Built with precision using the Card component library
              </p>
              <div className="flex justify-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  React 19
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  TypeScript
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z" clipRule="evenodd" />
                  </svg>
                  Tailwind v4
                </span>
              </div>
            </div>

            <div className="flex justify-center gap-6 text-sm">
              <a href="/src/components/ui/Card.tsx" className="text-gray-600 hover:text-gold-500 transition-colors font-medium flex items-center gap-1 group/link">
                <svg className="w-4 h-4 group-hover/link:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                Card.tsx
              </a>
              <span className="text-gray-300">•</span>
              <a href="/src/components/ui/README.md" className="text-gray-600 hover:text-gold-500 transition-colors font-medium flex items-center gap-1 group/link">
                <svg className="w-4 h-4 group-hover/link:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Documentation
              </a>
              <span className="text-gray-300">•</span>
              <a href="https://github.com" className="text-gray-600 hover:text-gold-500 transition-colors font-medium flex items-center gap-1 group/link">
                <svg className="w-4 h-4 group-hover/link:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                </svg>
                GitHub
              </a>
            </div>

            <div className="pt-6 border-t border-gray-100 mx-auto max-w-2xl">
              <p className="text-xs text-gray-400">
                Designed with Artitec's signature "bubbly" design system featuring gold accents, shimmer effects, and architectural elements.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
