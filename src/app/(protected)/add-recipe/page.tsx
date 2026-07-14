'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Plus, Trash2, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { CATEGORIES, CUISINES, DIFFICULTY_LEVELS } from '@/lib/constants';
import { recipeService } from '@/services/recipeService';

const recipeSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be at most 100 characters'),
  shortDescription: z
    .string()
    .min(10, 'Short description must be at least 10 characters')
    .max(200, 'Short description must be at most 200 characters'),
  fullDescription: z
    .string()
    .min(20, 'Full description must be at least 20 characters'),
  category: z.enum(CATEGORIES as unknown as [string, ...string[]], {
    message: 'Please select a category',
  }),
  cuisine: z.enum(CUISINES as unknown as [string, ...string[]], {
    message: 'Please select a cuisine',
  }),
  cookingTime: z.number().min(1, 'Cooking time must be at least 1 minute').max(1440, 'Cooking time cannot exceed 24 hours'),
  difficulty: z.enum(DIFFICULTY_LEVELS as unknown as [string, ...string[]], {
    message: 'Please select a difficulty',
  }),
  ingredients: z
    .array(
      z.object({
        value: z.string().min(1, 'Ingredient detail is required'),
      })
    )
    .min(1, 'At least one ingredient is required'),
  instructions: z
    .array(
      z.object({
        value: z.string().min(1, 'Instruction detail is required'),
      })
    )
    .min(1, 'At least one step is required'),
  image: z.string().url('Please enter a valid image URL'),
});

type RecipeFormData = z.infer<typeof recipeSchema>;

export default function AddRecipePage() {
  const router = useRouter();
  const [imagePreview, setImagePreview] = useState('');

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RecipeFormData>({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      title: '',
      shortDescription: '',
      fullDescription: '',
      category: undefined,
      cuisine: undefined,
      cookingTime: 0,
      difficulty: undefined,
      ingredients: [{ value: '' }],
      instructions: [{ value: '' }],
      image: '',
    },
  });

  const {
    fields: ingredientFields,
    append: appendIngredient,
    remove: removeIngredient,
  } = useFieldArray({
    control,
    name: 'ingredients',
  });

  const {
    fields: instructionFields,
    append: appendInstruction,
    remove: removeInstruction,
  } = useFieldArray({
    control,
    name: 'instructions',
  });

  // Watch image URL to show live previews
  const imageUrl = watch('image');
  React.useEffect(() => {
    if (imageUrl && imageUrl.startsWith('http')) {
      setImagePreview(imageUrl);
    } else {
      setImagePreview('');
    }
  }, [imageUrl]);

  const onSubmit = async (data: RecipeFormData) => {
    try {
      const payload = {
        ...data,
        difficulty: data.difficulty as 'Easy' | 'Medium' | 'Hard',
        ingredients: data.ingredients.map((ing) => ing.value),
        instructions: data.instructions.map((inst) => inst.value),
      };
      
      const created = await recipeService.createRecipe(payload);
      toast.success('Recipe published successfully! 🍳');
      router.push(`/recipes/${created._id}`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || err.message || 'Failed to publish recipe');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full">
        {/* Back navigation */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-primary-container transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Go Back
        </button>

        <h1 className="text-3xl font-extrabold text-foreground font-display mb-8">
          Share a Recipe
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Details Panel */}
          <div className="lg:col-span-2 space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-outline-variant/20 shadow-sm">
            {/* Title */}
            <Input
              id="title"
              label="Recipe Title"
              placeholder="e.g. Grandma's Secret Apple Pie"
              error={errors.title?.message}
              {...register('title')}
            />

            {/* Descriptions */}
            <Input
              id="shortDescription"
              label="Short Description"
              placeholder="e.g. A crispy pastry crust loaded with sweet, cinnamon spiced apples."
              error={errors.shortDescription?.message}
              {...register('shortDescription')}
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-on-surface-variant">
                Full Description / About
              </label>
              <textarea
                rows={5}
                placeholder="Describe how the dish tastes, its historical context, or custom serving suggestions..."
                className={`w-full px-3 py-2 text-sm bg-surface-lowest border rounded-lg transition-all outline-none resize-y min-h-[100px]
                  ${errors.fullDescription ? 'border-error focus:ring-1 focus:ring-error' : 'border-outline-variant focus:border-primary-container focus:ring-1 focus:ring-primary-container'}`}
                {...register('fullDescription')}
              />
              {errors.fullDescription && (
                <span className="text-xs text-error font-medium">
                  {errors.fullDescription.message}
                </span>
              )}
            </div>

            {/* Ingredients Section */}
            <div className="border-t border-outline-variant/20 pt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-foreground font-display">Ingredients</h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => appendIngredient({ value: '' })}
                  className="gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </Button>
              </div>
              <div className="space-y-3">
                {ingredientFields.map((field, idx) => (
                  <div key={field.id} className="flex gap-2 items-start">
                    <Input
                      placeholder={`Ingredient #${idx + 1}`}
                      error={errors.ingredients?.[idx]?.value?.message}
                      {...register(`ingredients.${idx}.value`)}
                    />
                    {ingredientFields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => removeIngredient(idx)}
                        className="text-error hover:bg-error/5 h-9 mt-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Instructions Section */}
            <div className="border-t border-outline-variant/20 pt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-foreground font-display">Step-by-Step Guide</h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => appendInstruction({ value: '' })}
                  className="gap-1"
                >
                  <Plus className="w-4 h-4" /> Add Step
                </Button>
              </div>
              <div className="space-y-4">
                {instructionFields.map((field, idx) => (
                  <div key={field.id} className="flex gap-2 items-start">
                    <div className="w-6 h-6 rounded-full bg-primary-container/10 flex items-center justify-center font-bold text-xs text-primary-container flex-shrink-0 mt-2 font-display">
                      {idx + 1}
                    </div>
                    <div className="flex-grow">
                      <textarea
                        rows={2}
                        placeholder={`Describe step ${idx + 1}`}
                        className={`w-full px-3 py-2 text-sm bg-surface-lowest border rounded-lg transition-all outline-none resize-none
                          ${errors.instructions?.[idx]?.value?.message ? 'border-error focus:ring-1 focus:ring-error' : 'border-outline-variant focus:border-primary-container focus:ring-1 focus:ring-primary-container'}`}
                        {...register(`instructions.${idx}.value`)}
                      />
                      {errors.instructions?.[idx]?.value?.message && (
                        <span className="text-xs text-error font-medium">
                          {errors.instructions[idx]?.value?.message}
                        </span>
                      )}
                    </div>
                    {instructionFields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => removeInstruction(idx)}
                        className="text-error hover:bg-error/5 h-9 mt-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Metadata panel */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-outline-variant/20 shadow-sm space-y-6">
              {/* Category */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Category</label>
                <select
                  className={`w-full px-3 py-2 text-sm bg-surface-lowest border rounded-lg transition-all outline-none 
                    ${errors.category ? 'border-error' : 'border-outline-variant focus:border-primary-container'}`}
                  {...register('category')}
                >
                  <option value="">Select Category</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <span className="text-xs text-error font-medium">{errors.category.message}</span>
                )}
              </div>

              {/* Cuisine */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Cuisine</label>
                <select
                  className={`w-full px-3 py-2 text-sm bg-surface-lowest border rounded-lg transition-all outline-none 
                    ${errors.cuisine ? 'border-error' : 'border-outline-variant focus:border-primary-container'}`}
                  {...register('cuisine')}
                >
                  <option value="">Select Cuisine</option>
                  {CUISINES.map((cui) => (
                    <option key={cui} value={cui}>
                      {cui}
                    </option>
                  ))}
                </select>
                {errors.cuisine && (
                  <span className="text-xs text-error font-medium">{errors.cuisine.message}</span>
                )}
              </div>

              {/* Cooking Time */}
              <Input
                id="cookingTime"
                type="number"
                label="Cooking Time (minutes)"
                placeholder="e.g. 45"
                error={errors.cookingTime?.message}
                {...register('cookingTime', { valueAsNumber: true })}
              />

              {/* Difficulty */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Difficulty</label>
                <select
                  className={`w-full px-3 py-2 text-sm bg-surface-lowest border rounded-lg transition-all outline-none 
                    ${errors.difficulty ? 'border-error' : 'border-outline-variant focus:border-primary-container'}`}
                  {...register('difficulty')}
                >
                  <option value="">Select Difficulty</option>
                  {DIFFICULTY_LEVELS.map((diff) => (
                    <option key={diff} value={diff}>
                      {diff}
                    </option>
                  ))}
                </select>
                {errors.difficulty && (
                  <span className="text-xs text-error font-medium">{errors.difficulty.message}</span>
                )}
              </div>
            </div>

            {/* Image Preview & URL box */}
            <div className="bg-white p-6 rounded-3xl border border-outline-variant/20 shadow-sm space-y-4">
              <Input
                id="image"
                type="url"
                label="Image URL"
                placeholder="https://images.unsplash.com/..."
                error={errors.image?.message}
                {...register('image')}
              />

              <div className="aspect-[4/3] rounded-2xl bg-surface-low border border-dashed border-outline-variant/50 flex flex-col items-center justify-center relative overflow-hidden">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-4">
                    <ImageIcon className="w-8 h-8 text-outline mx-auto mb-2" />
                    <span className="text-xs text-on-surface-variant">
                      Image Preview Area
                    </span>
                  </div>
                )}
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isSubmitting}
            >
              Publish Recipe
            </Button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
