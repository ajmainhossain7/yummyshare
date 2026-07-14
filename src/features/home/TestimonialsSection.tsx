'use client';

import React from 'react';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      quote: "YummyShare is my absolute go-to for finding unique lunch ideas. The UI is exceptionally premium, clean and simple.",
      author: "Sarah Jenkins",
      role: "Home Cook",
      rating: 5,
      avatar: "SJ",
    },
    {
      quote: "As a professional pastry chef, sharing my recipes has never felt more rewarding. The community is supportive and engaged.",
      author: "David Vance",
      role: "Pastry Chef",
      rating: 5,
      avatar: "DV",
    },
    {
      quote: "Finding authentic Indian and Italian dishes with structured instructions has completely elevated my weekly meal preps.",
      author: "Elena Rostova",
      role: "Fitness Coach",
      rating: 5,
      avatar: "ER",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-lg mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-foreground font-display mb-3">
            Loved by Food Lovers
          </h2>
          <p className="text-sm text-on-surface-variant">
            Read stories from home cooks, enthusiasts, and expert chefs using YummyShare daily.
          </p>
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col justify-between p-8 bg-surface-low border border-outline-variant/30 rounded-3xl relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary-container/10 pointer-events-none" />
              
              <div>
                {/* Rating */}
                <div className="flex gap-1 mb-4 text-primary-container">
                  {Array.from({ length: item.rating }).map((_, r) => (
                    <Star key={r} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-foreground italic leading-relaxed mb-6">
                  &quot;{item.quote}&quot;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center font-bold text-sm text-primary-container">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground font-display">
                    {item.author}
                  </h4>
                  <p className="text-xs text-on-surface-variant">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
