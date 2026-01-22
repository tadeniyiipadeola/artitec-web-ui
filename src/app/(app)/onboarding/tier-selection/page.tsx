'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/customer/AuthContext';
import { onboardingService } from '@/services/api';
import { UserRole } from '@/types/api';
import Image from 'next/image';
import {
  ChevronLeft,
  Check,
  User,
  Home,
  Mail,
  Phone,
  Briefcase,
  Building2,
  MapPin,
  Calendar,
  Users,
  Shield,
  ArrowRight,
  Edit2,
} from 'lucide-react';

export default function VerificationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  // Get data from URL parameters (in a real app, this would come from API/state)
  const category = searchParams.get('category') || 'user';
  const subRole = searchParams.get('subRole') || 'buyer';
  const plan = searchParams.get('plan') || 'User Free';

  // Mock form data - in production, this would come from previous form submission
  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    // In production, fetch the form data from API or session storage
    // For now, using mock data
    setFormData({
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@example.com',
      phone: '(555) 123-4567',
      // Add more fields based on role
    });
  }, []);

  const getRoleDisplay = () => {
    if (category === 'user') {
      return {
        title: subRole === 'buyer' ? 'Home Buyer' : 'Community Explorer',
        icon: <Home size={24} className="text-brand-400" />,
        description: subRole === 'buyer'
          ? 'Actively searching for a new community to make home'
          : 'Browsing designs and saving inspirations',
      };
    } else if (category === 'builder') {
      if (subRole === 'builder-corp') {
        return {
          title: 'Enterprise Developer',
          icon: <Building2 size={24} className="text-brand-400" />,
          description: 'Large scale development operations',
        };
      } else if (subRole === 'builder-small') {
        return {
          title: 'Growing Builder',
          icon: <Building2 size={24} className="text-brand-400" />,
          description: 'Building and expanding your business',
        };
      } else {
        return {
          title: 'Sales Representative',
          icon: <Briefcase size={24} className="text-brand-400" />,
          description: 'Representing builder organizations',
        };
      }
    } else {
      return {
        title: subRole === 'comm-admin' ? 'Community Administrator' : 'Community Manager',
        icon: <Users size={24} className="text-brand-400" />,
        description: 'Managing community operations',
      };
    }
  };

  const handleConfirm = async () => {
    setIsLoading(true);

    try {
      // Map category to role
      let role: 'buyer' | 'builder' | 'community' | 'community_admin' | 'salesrep';
      if (category === 'user') {
        role = 'buyer';
      } else if (category === 'builder') {
        role = subRole === 'builder-rep' ? 'salesrep' : 'builder';
      } else {
        role = subRole === 'comm-admin' ? 'community_admin' : 'community';
      }

      // Prepare form data based on role
      const formPayload: any = {
        user_public_id: user?.id || '',
        role: role,
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
      };

      // Complete onboarding by committing form
      const result = await onboardingService.commitForm(formPayload);

      console.log('Onboarding completed successfully:', result);

      // Navigate to homefeed after successful onboarding
      router.push('/feed');
    } catch (error: any) {
      console.error('Failed to complete onboarding:', error);
      // TODO: Show error message to user
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = () => {
    // Navigate back to form-selection to edit
    router.push(`/onboarding/form-selection?category=${category}&subRole=${subRole}&plan=${plan}`);
  };

  const roleDisplay = getRoleDisplay();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 font-sans antialiased">
      {/* Two Column Layout */}
      <div className="flex min-h-screen">

        {/* Left Side - Visual */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-zinc-900 via-zinc-900 to-black relative overflow-hidden">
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
              <span className="font-serif text-2xl font-bold tracking-tight text-white">Artitec</span>
            </div>

            {/* Main Visual Content */}
            <div className="flex-1 flex items-center justify-center">
              <div className="max-w-md space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-bold text-white leading-tight">
                    Almost there!
                  </h2>
                  <p className="text-lg text-zinc-400 leading-relaxed">
                    Review your information and confirm to complete your onboarding journey.
                  </p>
                </div>

                {/* Success Indicator */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check size={16} className="text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Profile Complete</h3>
                      <p className="text-sm text-zinc-400">All required information has been provided</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check size={16} className="text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Role Selected</h3>
                      <p className="text-sm text-zinc-400">Your account type has been configured</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Shield size={16} className="text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Secure & Ready</h3>
                      <p className="text-sm text-zinc-400">Your account is secure and ready to use</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Quote */}
            <div className="border-l-2 border-brand-400 pl-4">
              <p className="text-zinc-400 italic mb-2">
                "The onboarding process was seamless and intuitive."
              </p>
              <p className="text-sm text-zinc-500">— Alex Rivera, Builder</p>
            </div>
          </div>
        </div>

        {/* Right Side - Verification Content */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-black">
          <div className="w-full max-w-xl">

            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center justify-between mb-8">
                {/* Logo - Mobile Only */}
                <div className="flex items-center gap-2.5 lg:hidden">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-200 to-brand-400 flex items-center justify-center shadow-lg shadow-brand-400/20">
                    <span className="font-serif font-bold text-black text-sm">A</span>
                  </div>
                  <span className="font-serif text-lg font-bold tracking-tight text-white">Artitec</span>
                </div>

                {/* Steps */}
                <div className="flex flex-col items-end lg:items-start lg:w-full">
                  <span className="text-[10px] font-medium text-zinc-500 uppercase tracking-wider mb-2">Step 4 of 4</span>
                  <div className="flex gap-2">
                    <div className="w-8 h-1 bg-brand-400 rounded-full"></div>
                    <div className="w-8 h-1 bg-brand-400 rounded-full"></div>
                    <div className="w-8 h-1 bg-brand-400 rounded-full"></div>
                    <div className="w-8 h-1 bg-brand-400 rounded-full shadow-[0_0_10px_rgba(245,196,48,0.5)]"></div>
                  </div>
                </div>
              </div>

              {/* Title */}
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-2">Review & Confirm</h1>
                <p className="text-sm lg:text-base text-zinc-400">Please verify your information before completing setup.</p>
              </div>
            </header>

            {/* Main Content */}
            <main className="space-y-6">

              {/* Role & Plan Summary */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-[50px] rounded-full pointer-events-none" />

                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Selected Role</span>
                    <button
                      onClick={handleEdit}
                      className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 transition-colors"
                    >
                      <Edit2 size={12} />
                      Edit
                    </button>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-zinc-800/50 flex items-center justify-center ring-1 ring-white/5">
                      {roleDisplay.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">{roleDisplay.title}</h3>
                      <p className="text-sm text-zinc-400 mb-3">{roleDisplay.description}</p>
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800/80 border border-zinc-700/50">
                        <span className="text-xs font-medium text-zinc-300">Plan:</span>
                        <span className="text-xs font-semibold text-brand-400">{plan}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Contact Information</span>
                  <button
                    onClick={handleEdit}
                    className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 transition-colors"
                  >
                    <Edit2 size={12} />
                    Edit
                  </button>
                </div>

                <div className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center flex-shrink-0">
                      <User size={14} className="text-zinc-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider mb-1">Full Name</p>
                      <p className="text-sm text-white font-medium">{formData.firstName} {formData.lastName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center flex-shrink-0">
                      <Mail size={14} className="text-zinc-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider mb-1">Email Address</p>
                      <p className="text-sm text-white font-medium">{formData.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center flex-shrink-0">
                      <Phone size={14} className="text-zinc-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider mb-1">Phone Number</p>
                      <p className="text-sm text-white font-medium">{formData.phone}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms & Privacy */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/50">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded bg-brand-400/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={12} className="text-brand-400" />
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    By confirming, you agree to our{' '}
                    <a href="/terms" className="text-brand-400 hover:text-brand-300 underline">Terms of Service</a>
                    {' '}and{' '}
                    <a href="/privacy" className="text-brand-400 hover:text-brand-300 underline">Privacy Policy</a>.
                  </p>
                </div>
              </div>

            </main>

            {/* Footer */}
            <footer className="mt-8 pt-6 border-t border-zinc-900 space-y-4">
              <button
                onClick={handleConfirm}
                disabled={isLoading}
                className="w-full bg-white hover:bg-zinc-100 text-black font-semibold h-14 rounded-xl text-base transition-all flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    Completing Setup...
                  </>
                ) : (
                  <>
                    Confirm & Complete Setup
                    <ArrowRight size={20} />
                  </>
                )}
              </button>

              <button
                onClick={handleEdit}
                className="w-full text-zinc-400 hover:text-zinc-300 text-sm font-medium py-2 transition-colors"
              >
                Go back to edit information
              </button>
            </footer>

          </div>
        </div>

      </div>
    </div>
  );
}
