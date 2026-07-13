import { api } from '@/lib/axios';
import { ApiResponse, ApiPaginatedResponse } from '@/types/api';
import { Recipe, RecipeStats } from '@/types/recipe';

export interface GetRecipesParams {
  search?: string;
  category?: string;
  cuisine?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export const recipeService = {
  async getAllRecipes(params: GetRecipesParams = {}): Promise<ApiPaginatedResponse<Recipe>['pagination'] & { data: Recipe[] }> {
    const response = await api.get<ApiPaginatedResponse<Recipe>>('/recipes', {
      params: {
        search: params.search || undefined,
        category: params.category || undefined,
        cuisine: params.cuisine || undefined,
        sort: params.sort || undefined,
        page: params.page || undefined,
        limit: params.limit || undefined,
      },
    });
    return {
      data: response.data.data,
      ...response.data.pagination,
    };
  },

  async getFeaturedRecipes(): Promise<Recipe[]> {
    const response = await api.get<ApiResponse<Recipe[]>>('/recipes/featured');
    return response.data.data || [];
  },

  async getRecipeById(id: string): Promise<Recipe> {
    const response = await api.get<ApiResponse<Recipe>>(`/recipes/${id}`);
    if (!response.data.data) throw new Error(response.data.error || 'Recipe not found');
    return response.data.data;
  },

  async getRelatedRecipes(id: string): Promise<Recipe[]> {
    const response = await api.get<ApiResponse<Recipe[]>>(`/recipes/${id}/related`);
    return response.data.data || [];
  },

  async getMyRecipes(): Promise<Recipe[]> {
    const response = await api.get<ApiResponse<Recipe[]>>('/recipes/my');
    return response.data.data || [];
  },

  async createRecipe(recipeData: Omit<Recipe, '_id' | 'author' | 'createdAt' | 'updatedAt'>): Promise<Recipe> {
    const response = await api.post<ApiResponse<Recipe>>('/recipes', recipeData);
    if (!response.data.data) throw new Error(response.data.error || 'Failed to create recipe');
    return response.data.data;
  },

  async deleteRecipe(id: string): Promise<void> {
    await api.delete(`/recipes/${id}`);
  },

  async getStats(): Promise<RecipeStats> {
    const response = await api.get<ApiResponse<RecipeStats>>('/recipes/stats');
    if (!response.data.data) throw new Error(response.data.error || 'Failed to fetch statistics');
    return response.data.data;
  },
};
