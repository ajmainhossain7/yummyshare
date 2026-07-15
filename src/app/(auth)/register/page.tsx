'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '@/store/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { GoogleLogin } from '@react-oauth/google';

const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name must be at most 50 characters'),
    email: z.string().email('Please enter a valid email address'),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { register: registerUser, loginWithGoogle } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerUser(data.name, data.email, data.password);
      toast.success('Account created! Welcome to YummyShare 🎉');
      router.push('/');
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Registration failed. Please try again.';
      toast.error(message);
    }
  };

  return (
    <div className="w-full max-w-md">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-6 lg:hidden">
          <span className="text-2xl">🍴</span>
          <span className="text-xl font-bold text-foreground font-display">YummyShare</span>
        </div>
        <h2 className="text-3xl font-bold text-foreground font-display mb-2">Create account</h2>
        <p className="text-on-surface-variant text-sm">
          Already have an account?{' '}
          <Link href="/login" className="text-primary-container font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Name */}
        <div className="relative">
          <User className="absolute left-3 top-[38px] w-4 h-4 text-outline pointer-events-none" />
          <Input
            id="name"
            type="text"
            label="Full name"
            placeholder="John Doe"
            error={errors.name?.message}
            className="pl-10"
            autoComplete="name"
            {...register('name')}
          />
        </div>

        {/* Email */}
        <div className="relative">
          <Mail className="absolute left-3 top-[38px] w-4 h-4 text-outline pointer-events-none" />
          <Input
            id="email"
            type="email"
            label="Email address"
            placeholder="you@example.com"
            error={errors.email?.message}
            className="pl-10"
            autoComplete="email"
            {...register('email')}
          />
        </div>

        {/* Password */}
        <div className="relative">
          <Lock className="absolute left-3 top-[38px] w-4 h-4 text-outline pointer-events-none" />
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            label="Password"
            placeholder="Min 6 chars, 1 uppercase, 1 number"
            error={errors.password?.message}
            className="pl-10 pr-10"
            autoComplete="new-password"
            {...register('password')}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[38px] text-outline hover:text-foreground transition-colors"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <Lock className="absolute left-3 top-[38px] w-4 h-4 text-outline pointer-events-none" />
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            label="Confirm password"
            placeholder="Re-enter your password"
            error={errors.confirmPassword?.message}
            className="pl-10 pr-10"
            autoComplete="new-password"
            {...register('confirmPassword')}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-[38px] text-outline hover:text-foreground transition-colors"
          >
            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isSubmitting}
          className="w-full"
          id="register-submit-btn"
        >
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </Button>

        <div className="relative flex items-center gap-3">
          <div className="flex-1 border-t border-outline-variant" />
          <span className="text-xs text-outline">or</span>
          <div className="flex-1 border-t border-outline-variant" />
        </div>

        {/* Google Login Component */}
        <div className="flex justify-center w-full">
          <GoogleLogin
            onSuccess={async (credentialResponse) => {
              if (credentialResponse.credential) {
                try {
                  await loginWithGoogle(credentialResponse.credential);
                  toast.success('Signed in with Google! 🍳');
                  router.push('/');
                } catch (err: any) {
                  toast.error(err.message || 'Google authentication failed');
                }
              }
            }}
            onError={() => {
              toast.error('Google Sign-In failed');
            }}
            useOneTap
            shape="pill"
            width={380}
          />
        </div>
      </form>


      {/* Footer */}
      <p className="mt-8 text-center text-xs text-on-surface-variant">
        By signing up, you agree to YummyShare&apos;s{' '}
        <span className="text-primary-container cursor-pointer hover:underline">Terms of Service</span>{' '}
        &amp;{' '}
        <span className="text-primary-container cursor-pointer hover:underline">Privacy Policy</span>
      </p>
    </div>
  );
}
