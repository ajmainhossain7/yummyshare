'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Clock, ChefHat, Globe, Calendar, ArrowLeft, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Spinner } from '@/components/ui/Spinner';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/ErrorState';
import { recipeService } from '@/services/recipeService';
import { formatCookingTime, getDifficultyVariant, formatDate, getInitials } from '@/lib/utils';
import { RecipeCard } from '@/components/recipe/RecipeCard';

export default function RecipeDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = React.use(params);
  const recipeId = resolvedParams.id;

  // Fetch current recipe
  const {
    data: recipe,
    isLoading: isRecipeLoading,
    error: recipeError,
    refetch: refetchRecipe,
  } = useQuery({
    queryKey: ['recipe', recipeId],
    queryFn: () => recipeService.getRecipeById(recipeId),
  });

  // Fetch related recipes
  const { data: relatedRecipes, isLoading: isRelatedLoading } = useQuery({
    queryKey: ['recipes', 'related', recipeId],
    queryFn: () => recipeService.getRelatedRecipes(recipeId),
    enabled: !!recipe,
  });

  const authorName =
    recipe && typeof recipe.author === 'object' ? recipe.author.name : 'Chef';

  if (isRecipeLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <Spinner size="lg" />
        </div>
        <Footer />
      </div>
    );
  }

  if (recipeError || !recipe) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow max-w-3xl mx-auto px-4 py-16 text-center">
          <ErrorState
            title="Recipe Not Found"
            message="We couldn't retrieve the recipe details. It may have been deleted."
            onRetry={refetchRecipe}
          />
          <Link href="/explore" className="mt-4 inline-block">
            <Button variant="outline">Back to Explore</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full">
        {/* Back Link */}
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-primary-container transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Explore
        </Link>

        {/* Recipe Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 items-start">
          {/* Image */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-outline-variant/30 shadow-md">
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Details metadata info */}
          <div className="flex flex-col gap-5">
            {/* Category badge */}
            <div className="flex gap-2">
              <Badge variant="primary">{recipe.category}</Badge>
              <Badge variant={getDifficultyVariant(recipe.difficulty)}>
                {recipe.difficulty}
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground font-display leading-tight">
              {recipe.title}
            </h1>

            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {recipe.shortDescription}
            </p>

            <div className="border-t border-b border-outline-variant/30 py-4 grid grid-cols-3 gap-4 text-center my-2">
              <div>
                <span className="block text-xs text-on-surface-variant font-medium mb-1">
                  Cuisine
                </span>
                <span className="font-bold text-foreground font-display flex items-center justify-center gap-1 text-sm sm:text-base">
                  <Globe className="w-4 h-4 text-outline" />
                  {recipe.cuisine}
                </span>
              </div>
              <div>
                <span className="block text-xs text-on-surface-variant font-medium mb-1">
                  Time
                </span>
                <span className="font-bold text-foreground font-display flex items-center justify-center gap-1 text-sm sm:text-base">
                  <Clock className="w-4 h-4 text-outline" />
                  {formatCookingTime(recipe.cookingTime)}
                </span>
              </div>
              <div>
                <span className="block text-xs text-on-surface-variant font-medium mb-1">
                  Difficulty
                </span>
                <span className="font-bold text-foreground font-display flex items-center justify-center gap-1 text-sm sm:text-base">
                  <ChefHat className="w-4 h-4 text-outline" />
                  {recipe.difficulty}
                </span>
              </div>
            </div>

            {/* Author card */}
            <div className="flex items-center gap-4 bg-surface-low p-4 rounded-2xl border border-outline-variant/20">
              <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center font-bold text-primary-container">
                {getInitials(authorName)}
              </div>
              <div>
                <span className="block text-xs text-on-surface-variant font-medium">
                  Recipe by
                </span>
                <span className="font-bold text-foreground font-display">{authorName}</span>
              </div>
              <div className="ml-auto text-xs text-on-surface-variant flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(recipe.createdAt)}
              </div>
            </div>
          </div>
        </div>

        {/* Content body split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
          {/* Ingredients list */}
          <div className="bg-white border border-outline-variant/20 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold font-display text-foreground mb-6 flex items-center gap-2">
              <span className="text-xl">🥗</span> Ingredients
            </h2>
            <ul className="space-y-4">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex gap-3 text-sm text-on-surface leading-relaxed">
                  <span className="text-primary-container select-none">✓</span>
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Full description & instructions */}
          <div className="lg:col-span-2 bg-white border border-outline-variant/20 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-8">
            <div>
              <h2 className="text-xl font-bold font-display text-foreground mb-4">
                About this dish
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed whitespace-pre-line">
                {recipe.fullDescription}
              </p>
            </div>

            <div className="border-t border-outline-variant/20 pt-6">
              <h2 className="text-xl font-bold font-display text-foreground mb-6 flex items-center gap-2">
                <span className="text-xl">🍳</span> Step-by-Step Instructions
              </h2>
              <ol className="space-y-6">
                {recipe.instructions.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="w-6 h-6 rounded-full bg-primary-container/10 flex items-center justify-center font-bold text-xs text-primary-container flex-shrink-0 mt-0.5 select-none font-display">
                      {i + 1}
                    </span>
                    <p className="text-sm text-on-surface leading-relaxed whitespace-pre-line">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Related Recipes */}
        {relatedRecipes && relatedRecipes.length > 0 && (
          <div className="border-t border-outline-variant/30 pt-12 mb-8">
            <h2 className="text-2xl font-bold text-foreground font-display mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {relatedRecipes.map((r) => (
                <RecipeCard key={r._id} recipe={r} />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
