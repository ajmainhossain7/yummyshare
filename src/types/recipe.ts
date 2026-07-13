import { User } from './auth';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface Recipe {
  _id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  cuisine: string;
  cookingTime: number;
  difficulty: DifficultyLevel;
  ingredients: string[];
  instructions: string[];
  image: string;
  author: User;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedRecipes {
  recipes: Recipe[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface RecipeStats {
  totalRecipes: number;
  totalCategories: number;
  categoryStats: { _id: string; count: number }[];
  cuisineStats: { _id: string; count: number }[];
}
