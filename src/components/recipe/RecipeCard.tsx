'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, ChefHat, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { Recipe } from '@/types/recipe';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatCookingTime, getDifficultyVariant, truncate, getInitials } from '@/lib/utils';

interface RecipeCardProps {
  recipe: Recipe;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  const authorName =
    typeof recipe.author === 'object' ? recipe.author.name : 'Chef';

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="recipe-card group flex flex-col bg-white border border-outline-variant/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 h-full"
    >
      {/* Image */}
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-surface-high flex-shrink-0">
        <Image
          src={recipe.image}
          alt={recipe.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="recipe-img object-cover transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=640&q=80';
          }}
        />
        {/* Difficulty overlay badge */}
        <div className="absolute top-3 right-3">
          <Badge variant={getDifficultyVariant(recipe.difficulty)}>
            {recipe.difficulty}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Category + Cuisine row */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-primary-container bg-primary-container/10 px-2.5 py-0.5 rounded-full">
            {recipe.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-on-surface-variant">
            <Globe className="w-3 h-3" />
            {recipe.cuisine}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-on-surface font-display leading-snug line-clamp-2 group-hover:text-primary-container transition-colors">
          {recipe.title}
        </h3>

        {/* Short description */}
        <p className="text-sm text-on-surface-variant leading-relaxed flex-1">
          {truncate(recipe.shortDescription, 100)}
        </p>

        {/* Divider */}
        <div className="border-t border-outline-variant/30" />

        {/* Footer: author + cooking time + button */}
        <div className="flex items-center justify-between gap-2 pt-1">
          {/* Author & cooking time */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-7 h-7 rounded-full bg-primary-container/20 flex items-center justify-center flex-shrink-0 text-xs font-bold text-primary-container">
              {getInitials(authorName)}
            </div>
            <div className="flex items-center gap-1 text-xs text-on-surface-variant truncate">
              <Clock className="w-3 h-3 flex-shrink-0" />
              <span>{formatCookingTime(recipe.cookingTime)}</span>
            </div>
          </div>

          {/* View Details button */}
          <Link href={`/recipes/${recipe._id}`} className="flex-shrink-0">
            <Button variant="primary" size="sm" id={`view-recipe-${recipe._id}`}>
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
