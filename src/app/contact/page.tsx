'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Mail, Phone, MapPin, Send, HelpCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(4, 'Subject must be at least 4 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      // Simulate API submit delay
      await new Promise((res) => setTimeout(res, 1200));
      toast.success('Your message has been sent successfully! 📨');
      reset();
    } catch {
      toast.error('Failed to submit message. Please try again.');
    }
  };

  const contactDetails = [
    {
      icon: <Mail className="w-5 h-5 text-primary-container" />,
      title: 'Email Address',
      value: 'support@yummyshare.com',
      desc: 'Send us support tickets or feedback directly.',
    },
    {
      icon: <Phone className="w-5 h-5 text-secondary" />,
      title: 'Phone Support',
      value: '+1 (555) 123-4567',
      desc: 'Mon - Fri, 9am - 5pm EST.',
    },
    {
      icon: <MapPin className="w-5 h-5 text-primary" />,
      title: 'Headquarters',
      value: '100 Culinary Plaza, NY 10001',
      desc: 'Our central recipe kitchen hub.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center max-w-lg mx-auto mb-16">
          <h1 className="text-3xl font-extrabold text-foreground font-display mb-2">
            Get in Touch
          </h1>
          <p className="text-sm text-on-surface-variant">
            Have questions about YummyShare or need technical assistance? Fill out the form or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Direct Details Sidebar */}
          <div className="flex flex-col gap-6 lg:col-span-1">
            {contactDetails.map((detail, idx) => (
              <div
                key={idx}
                className="bg-white border border-outline-variant/20 rounded-3xl p-6 shadow-sm flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-surface-low flex items-center justify-center flex-shrink-0">
                  {detail.icon}
                </div>
                <div>
                  <h3 className="font-bold text-foreground font-display text-sm">
                    {detail.title}
                  </h3>
                  <p className="text-sm font-semibold text-primary-container mt-1 font-display">
                    {detail.value}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {detail.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Form Area */}
          <div className="lg:col-span-2 bg-white border border-outline-variant/20 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold font-display text-foreground mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary-container" /> Send Us a Message
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                  id="name"
                  label="Your Name"
                  placeholder="John Doe"
                  error={errors.name?.message}
                  {...register('name')}
                />
                <Input
                  id="email"
                  label="Email Address"
                  placeholder="you@example.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
              </div>

              <Input
                id="subject"
                label="Subject"
                placeholder="What is this regarding?"
                error={errors.subject?.message}
                {...register('subject')}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Message</label>
                <textarea
                  rows={6}
                  placeholder="Write your message here..."
                  className={`w-full px-3 py-2 text-sm bg-surface-lowest border rounded-lg transition-all outline-none resize-none min-h-[120px]
                    ${errors.message ? 'border-error focus:ring-1 focus:ring-error' : 'border-outline-variant focus:border-primary-container focus:ring-1 focus:ring-primary-container'}`}
                  {...register('message')}
                />
                {errors.message && (
                  <span className="text-xs text-error font-medium">{errors.message.message}</span>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="gap-1.5"
                isLoading={isSubmitting}
              >
                <Send className="w-4 h-4" /> Send Message
              </Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
