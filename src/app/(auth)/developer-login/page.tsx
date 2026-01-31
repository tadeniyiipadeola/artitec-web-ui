'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Mail,
  Lock,
  Building2,
  Chrome,
  ArrowRight,
  FileText,
  HelpCircle,
  Activity,
  DatabaseZap,
} from 'lucide-react';
import { useDeveloperAuth } from '@/contexts/developer/DeveloperAuthContext';

export default function DeveloperLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberDevice, setRememberDevice] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login, error, clearError } = useDeveloperAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    clearError();

    try {
      await login({ email, password });
      // Navigation handled by the context
    } catch (err) {
      console.error('Login failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-400 font-sans antialiased flex selection:bg-brand-600/20 selection:text-brand-200">
      {/* Left Side: Login Form */}
      <div className="w-full lg:w-[480px] flex flex-col justify-between p-8 lg:p-12 relative z-20 bg-zinc-950 border-r border-zinc-800/40">
        {/* Header / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex-shrink-0 relative">
            <Image
              src="/artitec_logo.png"
              alt="Artitec Logo"
              width={40}
              height={40}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-white">Artitec</span>
        </div>

        {/* Main Form Area */}
        <div className="w-full max-w-[340px] mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-zinc-100 tracking-tight">
              Builder Intelligence
            </h1>
            <p className="text-sm text-zinc-500">
              Sign in to curate lot availability, products, and sync live construction timelines.
            </p>
          </div>

          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white hover:border-zinc-700 transition-all">
              <Building2 className="w-4 h-4" />
              SSO
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white hover:border-zinc-700 transition-all">
              <Chrome className="w-4 h-4" />
              Google
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-950 px-2 text-zinc-600 tracking-wider font-medium">
                Or continue with
              </span>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3">
              <p className="text-sm font-medium text-red-400">{error}</p>
            </div>
          )}

          {/* Email Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400" htmlFor="email">
                Work Email
              </label>
              <div className="relative group">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-zinc-600 group-focus-within:text-brand-400 transition-colors" />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md pl-9 pr-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                  placeholder="manager@developer.com"
                  suppressHydrationWarning
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                className="text-xs font-medium text-zinc-400 flex justify-between items-center"
                htmlFor="password"
              >
                Password
                <Link
                  href="/forgot-password"
                  className="text-brand-400 hover:text-brand-300 hover:underline transition-colors"
                >
                  Forgot password?
                </Link>
              </label>
              <div className="relative group">
                <Lock className="absolute left-3 top-2.5 w-4 h-4 text-zinc-600 group-focus-within:text-brand-400 transition-colors" />
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md pl-9 pr-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                  suppressHydrationWarning
                />
              </div>
            </div>

            <div className="flex items-center pt-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="hidden"
                />
                <div
                  className={`w-3.5 h-3.5 border rounded flex items-center justify-center transition-colors group-hover:border-zinc-500 ${
                    rememberDevice
                      ? 'bg-brand-400 border-brand-400'
                      : 'border-zinc-700 bg-zinc-900'
                  }`}
                >
                  {rememberDevice && (
                    <svg
                      className="w-2.5 h-2.5 text-white pointer-events-none"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-xs text-zinc-500 group-hover:text-zinc-400 select-none">
                  Remember device
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full relative overflow-hidden bg-white hover:bg-gray-50 text-gray-900 text-sm font-medium py-2.5 rounded-md shadow-md hover:shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {/* Animated Gradient Overlay - Only on Hover */}
              <div className="absolute inset-y-0 -left-full w-[200%] opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/80 to-transparent group-hover:animate-shimmer-sweep mix-blend-overlay"></div>

              <span className="relative z-10 flex items-center gap-2">
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Signing in...
                  </>
                ) : (
                  <>
                    Access Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </span>
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-zinc-600">
          <div className="flex gap-4">
            <a href="#" className="hover:text-zinc-400 transition-colors flex items-center gap-1">
              <FileText className="w-3 h-3" />
              Documentation
            </a>
            <a href="#" className="hover:text-zinc-400 transition-colors flex items-center gap-1">
              <HelpCircle className="w-3 h-3" />
              Support
            </a>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Live Feed Active</span>
          </div>
        </div>
      </div>

      {/* Right Side: Visual & Marketing */}
      <div className="hidden lg:flex flex-1 bg-[#08080a] relative overflow-hidden items-center justify-center">
        {/* Background Grid Effect */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #27272a 1px, transparent 1px), linear-gradient(to bottom, #27272a 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            maskImage: 'linear-gradient(to bottom, white, transparent)',
          }}
        ></div>

        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-400/10 rounded-full blur-[120px] pointer-events-none"></div>

        {/* 3D Visualization Container */}
        <div className="relative w-[600px] h-[600px] select-none pointer-events-none" style={{ perspective: '1000px' }}>
          {/* Abstract Map/Data Layers */}
          <div
            className="absolute inset-0 border border-zinc-800/30 rounded-full opacity-20"
            style={{ animation: 'spin 80s linear infinite' }}
          ></div>
          <div
            className="absolute inset-16 border border-dashed border-zinc-800/30 rounded-full opacity-30"
            style={{ animation: 'spin 60s linear infinite reverse' }}
          ></div>

          {/* Floating Builder Data Card (JSON) */}
          <div
            className="absolute top-16 right-0 w-72 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-lg p-5 shadow-2xl"
            style={{
              animation: 'float 6s ease-in-out infinite',
            }}
          >
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <DatabaseZap className="w-3.5 h-3.5 text-brand-400" />
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                  Live Stream
                </span>
              </div>
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
            </div>
            <div className="space-y-1.5 font-mono text-[10px] leading-relaxed text-zinc-400">
              <div className="flex">
                <span className="text-zinc-600 w-4">1</span>
                <span className="text-purple-400">const</span>&nbsp;lotData = {'{'}
              </div>
              <div className="flex">
                <span className="text-zinc-600 w-4">2</span>
                &nbsp;&nbsp;builder: <span className="text-emerald-400">'Perry Homes'</span>,
              </div>
              <div className="flex">
                <span className="text-zinc-600 w-4">3</span>
                &nbsp;&nbsp;community: <span className="text-emerald-400">'Bridgeland'</span>,
              </div>
              <div className="flex">
                <span className="text-zinc-600 w-4">4</span>
                &nbsp;&nbsp;lotId: <span className="text-amber-400">8429</span>,
              </div>
              <div className="flex">
                <span className="text-zinc-600 w-4">5</span>
                &nbsp;&nbsp;status: <span className="text-brand-400">'AVAILABLE'</span>,
              </div>
              <div className="flex">
                <span className="text-zinc-600 w-4">6</span>
                &nbsp;&nbsp;est_complete: <span className="text-emerald-400">'Nov 2024'</span>
              </div>
              <div className="flex">
                <span className="text-zinc-600 w-4">7</span>
                {'}'}
              </div>
            </div>
          </div>

          {/* Floating Connected Builders List */}
          <div
            className="absolute bottom-24 -left-8 w-80 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl overflow-hidden"
            style={{
              animation: 'float 6s ease-in-out 3s infinite',
            }}
          >
            <div className="flex items-center justify-between px-4 py-3 bg-zinc-800/30 border-b border-white/5">
              <span className="text-[11px] font-semibold text-zinc-300 uppercase tracking-wide">
                Builder Feeds
              </span>
              <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-700">
                5 Active
              </span>
            </div>

            <div className="divide-y divide-zinc-800/50">
              {/* Builder Item 1 */}
              <div className="flex items-center justify-between px-4 py-2.5 hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded flex items-center justify-center bg-zinc-800 text-[10px] font-bold text-zinc-400">
                    PH
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium text-zinc-200">Perry Homes</span>
                    <span className="text-[9px] text-zinc-500">Syncing inventory...</span>
                  </div>
                </div>
                <Activity className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              </div>

              {/* Builder Item 2 */}
              <div className="flex items-center justify-between px-4 py-2.5 hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded flex items-center justify-center bg-zinc-800 text-[10px] font-bold text-zinc-400">
                    TB
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium text-zinc-200">Toll Brothers</span>
                    <span className="text-[9px] text-zinc-500">Updated 2m ago</span>
                  </div>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
              </div>

              {/* Builder Item 3 */}
              <div className="flex items-center justify-between px-4 py-2.5 hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded flex items-center justify-center bg-zinc-800 text-[10px] font-bold text-zinc-400">
                    LH
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium text-zinc-200">Lennar</span>
                    <span className="text-[9px] text-zinc-500">Updated 5m ago</span>
                  </div>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
              </div>

              {/* Builder Item 4 */}
              <div className="flex items-center justify-between px-4 py-2.5 hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded flex items-center justify-center bg-zinc-800 text-[10px] font-bold text-zinc-400">
                    CM
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium text-zinc-200">Chesmar</span>
                    <span className="text-[9px] text-zinc-500">Updated 12m ago</span>
                  </div>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Marketing Text Bottom Right */}
        <div className="absolute bottom-12 right-12 text-right max-w-sm pointer-events-none">
          <h2 className="text-xl font-medium text-white tracking-tight mb-2">
            Real-time Inventory Management
          </h2>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Seamlessly ingest data from top builders including Highland, Chesmar, and Toll Brothers
            to curate the perfect community experience.
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes shimmer-sweep {
          0% {
            left: -100%;
          }
          100% {
            left: 100%;
          }
        }

        .animate-shimmer-sweep {
          animation: shimmer-sweep 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}
