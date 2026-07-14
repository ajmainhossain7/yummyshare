'use client';

import React from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { recipeService } from '@/services/recipeService';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { SkeletonCard } from '@/components/ui/SkeletonCard';
import { ErrorState } from '@/components/ui/ErrorState';
import { Button } from '@/components/ui/Button';

export const FeaturedRecipesSection: React.FC = () => {
  const { data: recipes, isLoading, error, refetch } = useQuery({
    queryKey: ['recipes', 'featured'],
    queryFn: () => recipeService.getFeaturedRecipes(),
  });

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-foreground font-display mb-2">
              Featured Recipes
            </h2>
            <p className="text-sm text-on-surface-variant max-w-md">
              Hand-picked local and global culinary secrets freshly updated by our community of master chefs.
            </p>
          </div>
          <Link href="/explore" className="self-start sm:self-auto">
            <Button variant="outline" size="md">
              View All Recipes
            </Button>
          </Link>
        </div>

        {/* Content States */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <ErrorState
            title="Could not load featured recipes"
            message="There was an issue fetching recipes from our servers."
            onRetry={refetch}
          />
        ) : !recipes || recipes.length === 0 ? (
          <div className="text-center py-12 text-on-surface-variant bg-surface-low rounded-2xl border border-outline-variant/30">
            No recipes published yet. Be the first to share one!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
