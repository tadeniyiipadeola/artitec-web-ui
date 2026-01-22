'use client';

/**
 * UNIFIED AUTH PAGE - Web-Optimized Design
 *
 * Two-column layout matching onboarding page design:
 * - Left: Visual branding with features and testimonial
 * - Right: Sign in / Create account forms
 * - Dark theme with amber accents
 * - Segmented control for mode switching
 */

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/customer/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { logger, createLogContext } from '@/utils/logger';
import Image from 'next/image';
import {
  Mail,
  Lock,
  User,
  Phone,
  Check,
  Eye,
  EyeOff,
  ArrowRight,
} from 'lucide-react';

type AuthMode = 'signin' | 'create';

interface LabeledFieldProps {
  label: string;
  icon: React.ReactElement;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  autoComplete?: string;
  showSecureToggle?: boolean;
}

function LabeledField({
  label,
  icon,
  placeholder,
  type = 'text',
  value,
  onChange,
  required = false,
  autoComplete,
  showSecureToggle = false,
}: LabeledFieldProps) {
  const [isSecure, setIsSecure] = useState(type === 'password');

  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
        {label}
      </label>
      <div className="relative">
        {/* Icon */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500">
          {icon}
        </div>

        {/* Input */}
        <input
          type={showSecureToggle ? (isSecure ? 'password' : 'text') : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="block w-full pl-10 pr-10 py-3 rounded-lg bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-600 focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400 transition-all"
          suppressHydrationWarning
        />

        {/* Show/Hide toggle for password */}
        {showSecureToggle && (
          <button
            type="button"
            onClick={() => setIsSecure(!isSecure)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300 transition-colors"
          >
            {isSecure ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}

function getPasswordStrength(password: string): {
  label: string;
  progress: number;
  color: string;
} {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  switch (score) {
    case 0:
    case 1:
      return { label: 'Weak', progress: 0.2, color: 'bg-red-500' };
    case 2:
      return { label: 'Fair', progress: 0.4, color: 'bg-orange-500' };
    case 3:
      return { label: 'Okay', progress: 0.6, color: 'bg-yellow-500' };
    case 4:
      return { label: 'Good', progress: 0.8, color: 'bg-green-500' };
    case 5:
      return { label: 'Strong', progress: 1.0, color: 'bg-green-600' };
    default:
      return { label: 'Weak', progress: 0.2, color: 'bg-red-500' };
  }
}

const homeImages = [
  '/images/homes/home-1.jpg',
  '/images/homes/cottage-exterior-1.webp',
  '/images/homes/cottage-interior.webp',
  '/images/homes/cottage-exterior-2.webp',
  '/images/homes/home-2.jpeg',
];

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const { login, register, error, clearError } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const passwordStrength = mode === 'create' ? getPasswordStrength(password) : null;

  useEffect(() => {
    const context = createLogContext('LoginPage');
    logger.info('Login page loaded', context);
  }, []);

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % homeImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    clearError();

    const context = createLogContext('LoginPage');

    if (mode === 'create') {
      // Validate passwords match
      if (password !== confirmPassword) {
        setIsLoading(false);
        return;
      }

      // Format phone number to E.164 format
      let formattedPhone = phone.trim();
      if (formattedPhone) {
        const hasPlus = formattedPhone.startsWith('+');
        formattedPhone = formattedPhone.replace(/\D/g, '');

        if (!hasPlus && formattedPhone.length === 10) {
          formattedPhone = `+1${formattedPhone}`;
        } else if (hasPlus) {
          formattedPhone = `+${formattedPhone}`;
        } else if (formattedPhone.length === 11 && formattedPhone.startsWith('1')) {
          formattedPhone = `+${formattedPhone}`;
        }
      }

      logger.formSubmit('register', {
        ...context,
        metadata: { email, firstName, lastName, phone: formattedPhone },
      });

      try {
        await register({
          email,
          password,
          first_name: firstName,
          last_name: lastName,
          phone_e164: formattedPhone || undefined,
          confirm_password: confirmPassword,
        });
      } catch (err) {
        logger.debug('Registration form submission failed', {
          ...context,
          metadata: { email },
        });
      } finally {
        setIsLoading(false);
      }
      return;
    }

    logger.formSubmit('login', {
      ...context,
      metadata: { email },
    });

    try {
      await login({ email, password });
    } catch (err) {
      logger.debug('Login form submission failed', {
        ...context,
        metadata: { email },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleModeChange = (newMode: AuthMode) => {
    setMode(newMode);
    clearError();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-gray-900 dark:text-zinc-200 font-sans antialiased">
      {/* Two Column Layout */}
      <div className="flex min-h-screen">

        {/* Left Side - Visual/Branding */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-zinc-900 dark:via-zinc-900 dark:to-black relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(245, 196, 48) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-between p-12 w-full">
            {/* Logo */}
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
              <span className="font-serif text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Artitec</span>
            </div>

            {/* Main Visual Content - Image Carousel */}
            <div className="flex-1 flex flex-col items-center justify-center px-8">
              <div className="w-full max-w-lg space-y-6">
                {/* Image Carousel */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                  {homeImages.map((image, index) => (
                    <div
                      key={image}
                      className={`absolute inset-0 transition-opacity duration-1000 ${
                        index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`Beautiful home ${index + 1}`}
                        fill
                        className="object-cover"
                        priority={index === 0}
                      />
                    </div>
                  ))}

                  {/* Carousel Indicators */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {homeImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex
                            ? 'bg-white w-8'
                            : 'bg-white/50 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Text Content */}
                <div className="text-center space-y-3">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                    Discover Your Dream Home
                  </h2>
                  <p className="text-base text-gray-600 dark:text-zinc-400 leading-relaxed">
                    Browse beautiful properties, connect with trusted builders, and find the perfect home for your family.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Quote */}
            <div className="border-l-2 border-brand-400 pl-4">
              <p className="text-gray-600 dark:text-zinc-400 italic mb-2">
                "Artitec made finding our new home effortless. The platform is beautiful and so easy to use."
              </p>
              <p className="text-sm text-gray-500 dark:text-zinc-500">— Michael Chen, Homeowner</p>
            </div>
          </div>
        </div>

        {/* Right Side - Auth Forms */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-gray-50 dark:bg-black">
          <div className="w-full max-w-md">

            {/* Header - Mobile Logo */}
            <div className="mb-8 lg:hidden">
              <div className="flex items-center gap-3 mb-6">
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
                <span className="font-serif text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Artitec</span>
              </div>
            </div>

            {/* Title */}
            <div className="mb-8">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">
                {mode === 'signin' ? 'Welcome back' : 'Create account'}
              </h1>
              <p className="text-sm lg:text-base text-gray-600 dark:text-zinc-400">
                {mode === 'signin'
                  ? 'Sign in to access your account and continue your journey.'
                  : 'Join Artitec and start exploring your future home today.'}
              </p>
            </div>

            {/* Segmented Control */}
            <div className="mb-8">
              <div className="grid grid-cols-2 gap-2 p-1.5 bg-gray-200 dark:bg-zinc-900/60 rounded-2xl border border-gray-300 dark:border-zinc-800/50">
                <button
                  type="button"
                  onClick={() => handleModeChange('signin')}
                  className={`py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    mode === 'signin'
                      ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-zinc-500 hover:text-gray-700 dark:hover:text-zinc-300'
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange('create')}
                  className={`py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    mode === 'create'
                      ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-zinc-500 hover:text-gray-700 dark:hover:text-zinc-300'
                  }`}
                >
                  Create account
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 rounded-lg bg-red-500/10 border border-red-500/20 p-4">
                <p className="text-sm font-medium text-red-400">{error}</p>
              </div>
            )}

            {/* Forms Container */}
            <div className="relative">

              {/* Sign In Form */}
              <form
                onSubmit={handleSubmit}
                className={`space-y-5 transition-all duration-200 ${
                  mode === 'signin'
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 -translate-x-8 absolute inset-0 pointer-events-none'
                }`}
              >
                <LabeledField
                  label="Email"
                  icon={<Mail size={18} />}
                  placeholder="you@example.com"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  required
                  autoComplete="email"
                />

                <LabeledField
                  label="Password"
                  icon={<Lock size={18} />}
                  placeholder="Enter your password"
                  type="password"
                  value={password}
                  onChange={setPassword}
                  required
                  autoComplete="current-password"
                  showSecureToggle
                />

                {/* Remember me / Forgot password */}
                <div className="flex items-center justify-between text-sm pt-2">
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-brand-400 focus:ring-brand-400"
                    />
                    <label htmlFor="remember-me" className="ml-2 text-gray-600 dark:text-zinc-400">
                      Remember me
                    </label>
                  </div>
                  <Link
                    href="/forgot-password"
                    className="font-medium text-brand-400 hover:text-brand-300 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full relative overflow-hidden bg-brand-400 hover:bg-brand-500 text-black font-semibold h-12 rounded-md text-base transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(245,196,48,0.2)] hover:shadow-[0_0_30px_rgba(245,196,48,0.3)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-6 group"
                >
                  {/* Animated Gradient Overlay - Only on Hover */}
                  <div className="absolute inset-y-0 -left-full w-[200%] opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/80 to-transparent group-hover:animate-shimmer-sweep mix-blend-overlay"></div>

                  <span className="relative z-10 flex items-center gap-3">
                    {isLoading ? (
                      <>
                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Signing in...
                      </>
                    ) : (
                      <>
                        Sign in
                        <ArrowRight size={20} />
                      </>
                    )}
                  </span>
                </button>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300 dark:border-zinc-800" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-4 bg-gray-50 dark:bg-black text-gray-500 dark:text-zinc-500">Or continue with</span>
                  </div>
                </div>

                {/* Social Login Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    className="flex items-center justify-center px-4 py-3 rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 hover:border-gray-400 dark:hover:border-zinc-700 transition-all"
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                    Apple
                  </button>

                  <button
                    type="button"
                    className="flex items-center justify-center px-4 py-3 rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 hover:border-gray-400 dark:hover:border-zinc-700 transition-all"
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                    GitHub
                  </button>
                </div>
              </form>

              {/* Create Account Form */}
              <form
                onSubmit={handleSubmit}
                className={`space-y-4 transition-all duration-200 ${
                  mode === 'create'
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-8 absolute inset-0 pointer-events-none'
                }`}
              >
                {/* First & Last Name */}
                <div className="grid grid-cols-2 gap-3">
                  <LabeledField
                    label="First name"
                    icon={<User size={18} />}
                    placeholder="Jane"
                    value={firstName}
                    onChange={setFirstName}
                    required={mode === 'create'}
                    autoComplete="given-name"
                  />
                  <LabeledField
                    label="Last name"
                    icon={<User size={18} />}
                    placeholder="Doe"
                    value={lastName}
                    onChange={setLastName}
                    required={mode === 'create'}
                    autoComplete="family-name"
                  />
                </div>

                <LabeledField
                  label="Email"
                  icon={<Mail size={18} />}
                  placeholder="you@example.com"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  required={mode === 'create'}
                  autoComplete="email"
                />

                <LabeledField
                  label="Phone"
                  icon={<Phone size={18} />}
                  placeholder="+1 555 123 4567"
                  type="tel"
                  value={phone}
                  onChange={setPhone}
                  required={mode === 'create'}
                  autoComplete="tel"
                />

                <div>
                  <LabeledField
                    label="Password"
                    icon={<Lock size={18} />}
                    placeholder="At least 8 characters"
                    type="password"
                    value={password}
                    onChange={setPassword}
                    required={mode === 'create'}
                    autoComplete="new-password"
                    showSecureToggle
                  />

                  {/* Password Strength Indicator */}
                  {password && passwordStrength && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${passwordStrength.color} transition-all duration-300 rounded-full`}
                          style={{ width: `${passwordStrength.progress * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500 dark:text-zinc-500 min-w-[50px]">{passwordStrength.label}</span>
                    </div>
                  )}
                </div>

                <LabeledField
                  label="Confirm password"
                  icon={<Lock size={18} />}
                  placeholder="Re-enter password"
                  type="password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  required={mode === 'create'}
                  autoComplete="new-password"
                  showSecureToggle
                />

                {/* Terms checkbox */}
                <div className="flex items-start gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setAgreeToTerms(!agreeToTerms)}
                    className="flex-shrink-0 mt-0.5"
                  >
                    <div
                      className={`w-5 h-5 rounded-md border transition-all flex items-center justify-center ${
                        agreeToTerms
                          ? 'bg-brand-400 border-brand-400'
                          : 'bg-white dark:bg-zinc-900 border-gray-300 dark:border-zinc-700'
                      }`}
                    >
                      {agreeToTerms && (
                        <Check size={14} className="text-black" />
                      )}
                    </div>
                  </button>
                  <p className="text-sm text-gray-600 dark:text-zinc-400">
                    I agree to the{' '}
                    <Link href="/terms" className="text-brand-400 hover:text-brand-300">
                      Terms
                    </Link>
                    {' '}and{' '}
                    <Link href="/privacy" className="text-brand-400 hover:text-brand-300">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading || !agreeToTerms || password !== confirmPassword}
                  className="w-full relative overflow-hidden bg-brand-400 hover:bg-brand-500 text-black font-semibold h-12 rounded-md text-base transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(245,196,48,0.2)] hover:shadow-[0_0_30px_rgba(245,196,48,0.3)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-6 group"
                >
                  {/* Animated Gradient Overlay - Only on Hover */}
                  <div className="absolute inset-y-0 -left-full w-[200%] opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/80 to-transparent group-hover:animate-shimmer-sweep mix-blend-overlay"></div>

                  <span className="relative z-10 flex items-center gap-3">
                    {isLoading ? (
                      <>
                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Creating account...
                      </>
                    ) : (
                      <>
                        Create account
                        <ArrowRight size={20} />
                      </>
                    )}
                  </span>
                </button>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300 dark:border-zinc-800" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-4 bg-gray-50 dark:bg-black text-gray-500 dark:text-zinc-500">Or sign up with</span>
                  </div>
                </div>

                {/* Social Login Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    className="flex items-center justify-center px-4 py-3 rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 hover:border-gray-400 dark:hover:border-zinc-700 transition-all"
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                    Apple
                  </button>

                  <button
                    type="button"
                    className="flex items-center justify-center px-4 py-3 rounded-lg border border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 hover:border-gray-400 dark:hover:border-zinc-700 transition-all"
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                    GitHub
                  </button>
                </div>
              </form>
            </div>

            {/* Footer */}
            <p className="mt-8 text-center text-sm text-gray-500 dark:text-zinc-500">
              {mode === 'signin' ? (
                <>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => handleModeChange('create')}
                    className="font-semibold text-brand-400 hover:text-brand-300 transition-colors"
                  >
                    Sign up for free
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => handleModeChange('signin')}
                    className="font-semibold text-brand-400 hover:text-brand-300 transition-colors"
                  >
                    Sign in
                  </button>
                </>
              )}
            </p>

            {/* Developer Access Link */}
            <div className="mt-6 text-center">
              <Link
                href="/developer-login"
                className="inline-flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-500 hover:text-zinc-400 dark:hover:text-zinc-300 transition-colors"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                Developer Access
              </Link>
            </div>
          </div>
        </div>

      </div>

      <style jsx global>{`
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
