'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useAuth } from '@/store/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { GoogleLogin } from '@react-oauth/google';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { login, loginWithGoogle } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password);
      toast.success('Welcome back! 🍴');
      router.push('/');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Login failed. Please try again.';
      toast.error(message);
    }
  };

  const handleDemoLogin = () => {
    setValue('email', 'demo@yummyshare.com');
    setValue('password', 'Demo@1234');
    toast('Demo credentials filled in!', { icon: '👨‍🍳' });
  };

  return (
    <div className="w-full max-w-md">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-6 lg:hidden">
          <span className="text-2xl">🍴</span>
          <span className="text-xl font-bold text-foreground font-display">YummyShare</span>
        </div>
        <h2 className="text-3xl font-bold text-foreground font-display mb-2">Welcome back</h2>
        <p className="text-on-surface-variant text-sm">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-primary-container font-semibold hover:underline">
            Sign up for free
          </Link>
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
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

        <div className="relative">
          <Lock className="absolute left-3 top-[38px] w-4 h-4 text-outline pointer-events-none" />
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            label="Password"
            placeholder="Enter your password"
            error={errors.password?.message}
            className="pl-10 pr-10"
            autoComplete="current-password"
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

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isSubmitting}
          className="w-full"
          id="login-submit-btn"
        >
          {isSubmitting ? 'Signing in...' : 'Sign in'}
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

        <Button
          type="button"
          variant="outline"
          size="lg"
          className="w-full"
          onClick={handleDemoLogin}
          id="demo-login-btn"
        >
          👨‍🍳 Try Demo Account
        </Button>
      </form>

      {/* Footer */}
      <p className="mt-8 text-center text-xs text-on-surface-variant">
        By continuing, you agree to YummyShare&apos;s{' '}
        <span className="text-primary-container cursor-pointer hover:underline">Terms</span> &amp;{' '}
        <span className="text-primary-container cursor-pointer hover:underline">Privacy Policy</span>
      </p>
    </div>
  );
}

