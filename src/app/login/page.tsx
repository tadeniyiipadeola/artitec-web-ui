'use client';

/**
 * UNIFIED AUTH PAGE - iOS Design Match
 *
 * Matches iOS AuthPage.swift design:
 * - Segmented control for Sign in / Create account toggle
 * - Custom labeled fields with icons
 * - Password strength indicator
 * - Terms agreement checkbox
 * - Social login buttons (Apple, GitHub)
 * - Gold gradient branding
 * - Single-page layout with smooth animations
 */

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { logger, createLogContext } from '@/utils/logger';
import Image from 'next/image';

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
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        {/* Icon */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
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
          className="block w-full pl-12 pr-12 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-gold-mid focus:outline-none focus:ring-2 focus:ring-gold-mid/20 transition-all"
        />

        {/* Show/Hide toggle for password */}
        {showSecureToggle && (
          <button
            type="button"
            onClick={() => setIsSecure(!isSecure)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {isSecure ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            )}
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

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const { login, error, clearError } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const passwordStrength = mode === 'create' ? getPasswordStrength(password) : null;

  useEffect(() => {
    const context = createLogContext('LoginPage');
    logger.info('Login page loaded', context);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    clearError();

    const context = createLogContext('LoginPage');

    if (mode === 'create') {
      logger.formSubmit('register', {
        ...context,
        metadata: { email, firstName, lastName },
      });

      // TODO: Implement registration
      console.log('Create account:', {
        email,
        password,
        firstName,
        lastName,
        phone,
        confirmPassword,
        agreeToTerms
      });
      setIsLoading(false);
      return;
    }

    logger.formSubmit('login', {
      ...context,
      metadata: { email },
    });

    try {
      await login({ email, password });
      // Success is logged in AuthContext
    } catch (err) {
      // Error is logged in AuthContext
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
    <div className="min-h-screen bg-white flex items-start justify-center px-5 py-8 overflow-hidden">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="mb-6">
          <div className="flex items-baseline gap-3 mb-2">
            {/* Artitec Logo */}
            <div className="w-12 h-12 flex-shrink-0 relative">
              <Image
                src="/artitec_logo.png"
                alt="Artitec Logo"
                width={48}
                height={48}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            {/* Artitec Title */}
            <h1
              className="text-[40px] leading-none tracking-wide"
              style={{
                fontFamily: 'serif',
                background: 'linear-gradient(135deg, #FFEDA3 0%, #F5C430 50%, #D4A624 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Artitec
            </h1>
          </div>
          <div className="mt-2">
            <h2 className="text-[28px] font-semibold tracking-tight text-gray-900 mb-1">
              Welcome back
            </h2>
            <p className="text-sm text-gray-500">
              Access your account or create a new one in seconds.
            </p>
          </div>
        </div>

        {/* Segmented Control */}
        <div className="mt-4 mb-8">
          <div className="bg-black/[0.06] p-1 rounded-[10px] flex gap-1 border border-black/[0.12]">
            <button
              type="button"
              onClick={() => handleModeChange('signin')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 ${
                mode === 'signin'
                  ? 'bg-white shadow-sm text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('create')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 ${
                mode === 'create'
                  ? 'bg-white shadow-sm text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Create account
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Form - with slide + fade transitions */}
        <div className="relative">
          <form
            onSubmit={handleSubmit}
            className={`space-y-5 transition-all duration-150 ease-in-out ${
              mode === 'signin'
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-8 absolute inset-0 pointer-events-none'
            }`}
          >
            {/* Sign In Form */}
            {/* Email field */}
            <LabeledField
              label="Email"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              }
              placeholder="you@example.com"
              type="email"
              value={email}
              onChange={setEmail}
              required
              autoComplete="email"
            />

            {/* Password field */}
            <LabeledField
              label="Password"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              }
              placeholder="••••••••"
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
                  className="h-4 w-4 rounded border-gray-300 text-[#F5C430] focus:ring-[#F5C430]"
                />
                <label htmlFor="remember-me" className="ml-2 text-gray-700">
                  Stay signed in
                </label>
              </div>
              <Link
                href="/forgot-password"
                className="font-medium text-[#F5C430] hover:text-[#D4A624] transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="relative w-full flex justify-center items-center gap-2 py-3 px-4 rounded-[10px] text-sm font-semibold text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-4"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-black/[0.12]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-4 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-3">
              {/* Apple Sign In */}
              <button
                type="button"
                className="flex items-center justify-center px-4 py-3 rounded-[10px] border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                Apple
              </button>

              {/* GitHub Sign In */}
              <button
                type="button"
                className="flex items-center justify-center px-4 py-3 rounded-[10px] border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all"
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
            className={`space-y-3.5 transition-all duration-150 ease-in-out ${
              mode === 'create'
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-8 absolute inset-0 pointer-events-none'
            }`}
          >
            {/* First & Last Name - side by side */}
            <div className="grid grid-cols-2 gap-3">
              <LabeledField
                label="First name"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                }
                placeholder="Jane"
                value={firstName}
                onChange={setFirstName}
                required={mode === 'create'}
                autoComplete="given-name"
              />
              <LabeledField
                label="Last name"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                }
                placeholder="Appleseed"
                value={lastName}
                onChange={setLastName}
                required={mode === 'create'}
                autoComplete="family-name"
              />
            </div>

            {/* Email field */}
            <LabeledField
              label="Email"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              }
              placeholder="you@example.com"
              type="email"
              value={email}
              onChange={setEmail}
              required={mode === 'create'}
              autoComplete="email"
            />

            {/* Phone field */}
            <LabeledField
              label="Phone"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              }
              placeholder="+1 555 123 4567"
              type="tel"
              value={phone}
              onChange={setPhone}
              required={mode === 'create'}
              autoComplete="tel"
            />

            {/* Password field with strength indicator */}
            <div>
              <LabeledField
                label="Password"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                }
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
                  <div className="flex-1 h-1.5 bg-white/[0.12] rounded-full overflow-hidden">
                    <div
                      className={`h-full ${passwordStrength.color} transition-all duration-300 rounded-full`}
                      style={{ width: `${passwordStrength.progress * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 min-w-[50px]">{passwordStrength.label}</span>
                </div>
              )}
            </div>

            {/* Confirm Password field */}
            <LabeledField
              label="Confirm password"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              }
              placeholder="Re-enter password"
              type="password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              required={mode === 'create'}
              autoComplete="new-password"
              showSecureToggle
            />

            {/* Terms checkbox */}
            <div className="flex items-start gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setAgreeToTerms(!agreeToTerms)}
                className="flex-shrink-0 mt-0.5"
              >
                <div
                  className={`w-[22px] h-[22px] rounded-md border transition-all ${
                    agreeToTerms
                      ? 'bg-white/[0.12] border-white/[0.15]'
                      : 'bg-white/[0.06] border-white/[0.15]'
                  } flex items-center justify-center`}
                >
                  {agreeToTerms && (
                    <svg className="w-3 h-3 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </button>
              <p className="text-sm text-gray-600">
                I agree to the{' '}
                <Link href="/terms" className="text-cyan-600 hover:text-cyan-700">
                  Terms
                </Link>
                {' '}and{' '}
                <Link href="/privacy" className="text-cyan-600 hover:text-cyan-700">
                  Privacy
                </Link>
                .
              </p>
            </div>

            {/* Submit Button - Create */}
            <button
              type="submit"
              disabled={isLoading || !agreeToTerms || password !== confirmPassword}
              className={`relative w-full flex justify-center items-center gap-2 py-3 px-4 rounded-[10px] text-sm font-semibold tracking-tight text-white transition-all ${
                isLoading || !agreeToTerms || password !== confirmPassword
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-black hover:bg-gray-900'
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Creating account...
                </>
              ) : (
                <>
                  Create account
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative pt-1">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-black/[0.12]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-4 bg-white text-gray-500">Or sign up with</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pt-2.5">
              {/* Apple Sign In */}
              <button
                type="button"
                className="flex items-center justify-center px-4 py-3 rounded-[10px] border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                Apple
              </button>

              {/* GitHub Sign In */}
              <button
                type="button"
                className="flex items-center justify-center px-4 py-3 rounded-[10px] border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                GitHub
              </button>
            </div>
          </form>
        </div>

        {/* Footer - removed old form tag below */}
        <p className="mt-8 text-center text-sm text-gray-600">
          {mode === 'signin' ? (
            <>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => handleModeChange('create')}
                className="font-semibold text-[#F5C430] hover:text-[#D4A624] transition-colors"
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
                className="font-semibold text-[#F5C430] hover:text-[#D4A624] transition-colors"
              >
                Sign in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
