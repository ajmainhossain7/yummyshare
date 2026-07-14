'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Trash2, Eye, Plus, AlertTriangle, ExternalLink } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Spinner } from '@/components/ui/Spinner';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { recipeService } from '@/services/recipeService';
import { formatCookingTime, getDifficultyVariant } from '@/lib/utils';

export default function ManageRecipesPage() {
  const queryClient = useQueryClient();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Fetch my recipes
  const {
    data: recipes = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['recipes', 'my'],
    queryFn: () => recipeService.getMyRecipes(),
  });

  // Delete recipe mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => recipeService.deleteRecipe(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recipes'] });
      toast.success('Recipe deleted successfully');
      setDeleteId(null);
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || err.message || 'Failed to delete recipe');
      setDeleteId(null);
    },
  });

  const handleDeleteConfirm = () => {
    if (deleteId) {
      deleteMutation.mutate(deleteId);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-foreground font-display mb-2">
              Recipe Dashboard
            </h1>
            <p className="text-sm text-on-surface-variant">
              Manage your published culinary recipes, monitor details, or delete posts.
            </p>
          </div>
          <Link href="/add-recipe">
            <Button variant="primary" size="md" className="gap-1.5">
              <Plus className="w-4 h-4" /> Share Recipe
            </Button>
          </Link>
        </div>

        {/* Content Table states */}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <ErrorState
            title="Failed to load dashboard"
            message="There was an issue fetching your personal recipes. Please retry."
            onRetry={refetch}
          />
        ) : recipes.length === 0 ? (
          <div className="bg-white border border-outline-variant/20 rounded-3xl p-8">
            <EmptyState
              title="No Recipes Shared Yet"
              description="Your dashboard is currently empty. Click the button above to publish your first recipe!"
            />
          </div>
        ) : (
          <div className="bg-white border border-outline-variant/20 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-low border-b border-outline-variant/30 text-xs font-semibold uppercase tracking-wider text-on-surface-variant font-display">
                    <th className="px-6 py-4">Recipe Info</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Cuisine</th>
                    <th className="px-6 py-4">Difficulty</th>
                    <th className="px-6 py-4">Time</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/25 text-sm text-on-surface">
                  {recipes.map((recipe) => (
                    <tr key={recipe._id} className="hover:bg-surface-low/30 transition-colors">
                      {/* Image + Title */}
                      <td className="px-6 py-4 font-semibold text-foreground min-w-[240px]">
                        <div className="flex items-center gap-4">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-surface-high flex-shrink-0">
                            <Image
                              src={recipe.image}
                              alt={recipe.title}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          <span className="line-clamp-1">{recipe.title}</span>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-xs font-semibold bg-primary-container/10 text-primary-container px-2.5 py-0.5 rounded-full">
                          {recipe.category}
                        </span>
                      </td>

                      {/* Cuisine */}
                      <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant font-medium">
                        {recipe.cuisine}
                      </td>

                      {/* Difficulty */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={getDifficultyVariant(recipe.difficulty)}>
                          {recipe.difficulty}
                        </Badge>
                      </td>

                      {/* Cooking Time */}
                      <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant font-medium">
                        {formatCookingTime(recipe.cookingTime)}
                      </td>

                      {/* Action buttons */}
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="flex justify-end gap-2">
                          <Link href={`/recipes/${recipe._id}`}>
                            <Button variant="outline" size="sm" className="h-9 px-3 gap-1">
                              <Eye className="w-4 h-4" /> View
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setDeleteId(recipe._id)}
                            className="text-error border-outline-variant/50 hover:bg-error/5 hover:text-error h-9 px-3"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal Overlay */}
        {deleteId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="w-full max-w-md bg-white border border-outline-variant/20 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-error" />
                </div>
                <h3 className="text-lg font-bold font-display text-foreground">
                  Confirm Deletion
                </h3>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Are you sure you want to delete this recipe? This action is permanent and cannot be undone.
              </p>
              <div className="flex justify-end gap-3 mt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDeleteId(null)}
                  disabled={deleteMutation.isPending}
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleDeleteConfirm}
                  isLoading={deleteMutation.isPending}
                >
                  Delete Recipe
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
