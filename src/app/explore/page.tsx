'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { Search, SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { SkeletonCard } from '@/components/ui/SkeletonCard';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { CATEGORIES, CUISINES, SORT_OPTIONS } from '@/lib/constants';
import { recipeService } from '@/services/recipeService';

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read initial values from URL search params
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';
  const initialCuisine = searchParams.get('cuisine') || '';
  const initialSort = searchParams.get('sort') || 'newest';
  const initialPage = parseInt(searchParams.get('page') || '1', 10);

  // States
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [cuisine, setCuisine] = useState(initialCuisine);
  const [sort, setSort] = useState(initialSort);
  const [page, setPage] = useState(initialPage);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync state with URL when it changes externally
  useEffect(() => {
    setSearchInput(searchParams.get('search') || '');
    setCategory(searchParams.get('category') || '');
    setCuisine(searchParams.get('cuisine') || '');
    setSort(searchParams.get('sort') || 'newest');
    setPage(parseInt(searchParams.get('page') || '1', 10));
  }, [searchParams]);

  // Debounced search trigger (or triggered on Enter/Submit)
  const updateUrlParams = (newParams: Record<string, string | number | undefined>) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    
    Object.entries(newParams).forEach(([k, v]) => {
      if (v === undefined || v === '') {
        nextParams.delete(k);
      } else {
        nextParams.set(k, String(v));
      }
    });

    router.push(`/explore?${nextParams.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    updateUrlParams({ search: searchInput, page: 1 });
  };

  const handleCategoryChange = (val: string) => {
    setPage(1);
    setCategory(val);
    updateUrlParams({ category: val, page: 1 });
  };

  const handleCuisineChange = (val: string) => {
    setPage(1);
    setCuisine(val);
    updateUrlParams({ cuisine: val, page: 1 });
  };

  const handleSortChange = (val: string) => {
    setPage(1);
    setSort(val);
    updateUrlParams({ sort: val, page: 1 });
  };

  const handlePageChange = (val: number) => {
    setPage(val);
    updateUrlParams({ page: val });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearFilters = () => {
    setSearchInput('');
    setCategory('');
    setCuisine('');
    setSort('newest');
    setPage(1);
    router.push('/explore');
  };

  // Fetching data
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['recipes', { search: searchParams.get('search'), category, cuisine, sort, page }],
    queryFn: () =>
      recipeService.getAllRecipes({
        search: searchParams.get('search') || '',
        category,
        cuisine,
        sort,
        page,
        limit: 9,
      }),
  });

  const recipes = data?.data || [];
  const totalPages = data?.totalPages || 1;
  const totalRecipes = data?.total || 0;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-foreground font-display mb-2">
            Explore Recipes
          </h1>
          <p className="text-sm text-on-surface-variant">
            Discover a world of cuisines, flavors, and cooking styles shared by our community.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="mb-6 flex gap-2">
          <div className="relative flex-grow">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-outline" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search recipes, ingredients, cuisines..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-outline-variant/65 rounded-xl outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all"
            />
          </div>
          <Button type="submit" variant="primary" size="md">
            Search
          </Button>
        </form>

        {/* Action Bar (Filters toggle + Sorting) */}
        <div className="flex items-center justify-between gap-4 mb-8 bg-surface-low p-4 rounded-xl border border-outline-variant/20">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden gap-1.5"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </Button>
            <span className="text-xs text-on-surface-variant font-medium hidden sm:inline">
              Found {totalRecipes} {totalRecipes === 1 ? 'recipe' : 'recipes'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-outline hidden sm:inline" />
            <select
              value={sort}
              onChange={(e) => handleSortChange(e.target.value)}
              className="text-xs bg-white border border-outline-variant/50 rounded-lg py-1.5 pl-2.5 pr-8 outline-none focus:border-primary-container transition-all font-semibold"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {(category || cuisine || searchParams.get('search')) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearFilters}
                className="text-xs text-error hover:bg-error/5 gap-1"
              >
                <X className="w-3.5 h-3.5" />
                Clear
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:flex flex-col gap-6 bg-white border border-outline-variant/20 p-6 rounded-2xl sticky top-20 shadow-sm">
            <div>
              <h3 className="text-sm font-bold text-foreground font-display uppercase tracking-wider mb-4">
                Categories
              </h3>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => handleCategoryChange('')}
                  className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors font-medium ${
                    !category
                      ? 'bg-primary-container/10 text-primary-container font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-low hover:text-foreground'
                  }`}
                >
                  All Categories
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors font-medium ${
                      category === cat
                        ? 'bg-primary-container/10 text-primary-container font-semibold'
                        : 'text-on-surface-variant hover:bg-surface-low hover:text-foreground'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-outline-variant/30 pt-6">
              <h3 className="text-sm font-bold text-foreground font-display uppercase tracking-wider mb-4">
                Cuisines
              </h3>
              <div className="flex flex-col gap-2 max-h-60 overflow-y-auto pr-1">
                <button
                  onClick={() => handleCuisineChange('')}
                  className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors font-medium ${
                    !cuisine
                      ? 'bg-primary-container/10 text-primary-container font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-low hover:text-foreground'
                  }`}
                >
                  All Cuisines
                </button>
                {CUISINES.map((cui) => (
                  <button
                    key={cui}
                    onClick={() => handleCuisineChange(cui)}
                    className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors font-medium ${
                      cuisine === cui
                        ? 'bg-primary-container/10 text-primary-container font-semibold'
                        : 'text-on-surface-variant hover:bg-surface-low hover:text-foreground'
                    }`}
                  >
                    {cui}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Drawer Filters (Mobile) */}
          {showMobileFilters && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden">
              <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto flex flex-col gap-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold font-display text-foreground">Filters</h3>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-1.5 rounded-lg hover:bg-surface-low text-on-surface-variant hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div>
                  <h4 className="text-sm font-bold font-display text-foreground uppercase tracking-wider mb-3">
                    Categories
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleCategoryChange('')}
                      className={`text-xs py-1.5 px-3 rounded-lg transition-colors border font-semibold ${
                        !category
                          ? 'bg-primary-container/15 text-primary-container border-primary-container/30'
                          : 'bg-white text-on-surface-variant border-outline-variant/40 hover:bg-surface-low'
                      }`}
                    >
                      All
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => handleCategoryChange(cat)}
                        className={`text-xs py-1.5 px-3 rounded-lg transition-colors border font-semibold ${
                          category === cat
                            ? 'bg-primary-container/15 text-primary-container border-primary-container/30'
                            : 'bg-white text-on-surface-variant border-outline-variant/40 hover:bg-surface-low'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-outline-variant/30 pt-6">
                  <h4 className="text-sm font-bold font-display text-foreground uppercase tracking-wider mb-3">
                    Cuisines
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleCuisineChange('')}
                      className={`text-xs py-1.5 px-3 rounded-lg transition-colors border font-semibold ${
                        !cuisine
                          ? 'bg-primary-container/15 text-primary-container border-primary-container/30'
                          : 'bg-white text-on-surface-variant border-outline-variant/40 hover:bg-surface-low'
                      }`}
                    >
                      All
                    </button>
                    {CUISINES.map((cui) => (
                      <button
                        key={cui}
                        onClick={() => handleCuisineChange(cui)}
                        className={`text-xs py-1.5 px-3 rounded-lg transition-colors border font-semibold ${
                          cuisine === cui
                            ? 'bg-primary-container/15 text-primary-container border-primary-container/30'
                            : 'bg-white text-on-surface-variant border-outline-variant/40 hover:bg-surface-low'
                        }`}
                      >
                        {cui}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Recipes Listing Grid */}
          <div className="lg:col-span-3 flex flex-col gap-10">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : error ? (
              <ErrorState
                title="Failed to fetch recipes"
                message="We encountered an issue downloading the recipe grid. Please refresh."
                onRetry={refetch}
              />
            ) : recipes.length === 0 ? (
              <EmptyState
                title="No recipes found"
                description="We couldn't find any recipes matching your current filter set. Try adjusting your keywords or clearing filters."
                actionLabel="Reset Filters"
                onAction={handleClearFilters}
              />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {recipes.map((recipe) => (
                    <RecipeCard key={recipe._id} recipe={recipe} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 pt-6 border-t border-outline-variant/20 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(page - 1)}
                      disabled={page === 1}
                      className="px-2"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                    
                    {Array.from({ length: totalPages }).map((_, i) => {
                      const pageNum = i + 1;
                      return (
                        <Button
                          key={pageNum}
                          variant={page === pageNum ? 'primary' : 'outline'}
                          size="sm"
                          onClick={() => handlePageChange(pageNum)}
                          className="w-9 h-9 p-0"
                        >
                          {pageNum}
                        </Button>
                      );
                    })}

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(page + 1)}
                      disabled={page === totalPages}
                      className="px-2"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <SkeletonCard />
        </div>
        <Footer />
      </div>
    }>
      <ExploreContent />
    </Suspense>
  );
}
