'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from 'recharts';
import { recipeService } from '@/services/recipeService';
import { Spinner } from '@/components/ui/Spinner';

export const StatisticsSection: React.FC = () => {
  const { data: stats, isLoading, error } = useQuery({
    queryKey: ['recipes', 'stats'],
    queryFn: () => recipeService.getStats(),
  });

  const chartColors = ['#9d4300', '#f97316', '#006e2d', '#cea700', '#584237', '#ba1a1a'];

  // Format stats data for category chart
  const categoryData = stats?.categoryStats.map((item) => ({
    name: item._id,
    Recipes: item.count,
  })) || [];

  // Format stats data for cuisine chart
  const cuisineData = stats?.cuisineStats.map((item) => ({
    name: item._id,
    Recipes: item.count,
  })) || [];

  const renderTooltip = (props: any) => {
    const { active, payload } = props;
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-outline-variant/30 rounded-lg shadow-md text-xs font-medium font-sans">
          <p className="text-foreground mb-1 font-bold">{payload[0].payload.name}</p>
          <p className="text-primary-container">{payload[0].value} Recipes</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="py-20 bg-surface-low border-y border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-lg mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-foreground font-display mb-3">
            YummyShare by the Numbers
          </h2>
          <p className="text-sm text-on-surface-variant">
            Explore live platform statistics. See how recipes are distributed across categories and cuisines.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-72">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <div className="text-center py-12 text-error font-semibold">
            Could not fetch platform statistics at this time.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Category distribution */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-outline-variant/20 shadow-sm flex flex-col h-[400px]">
              <h3 className="text-lg font-bold text-foreground font-display mb-6">
                Recipes per Category
              </h3>
              <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData} margin={{ bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f6ded3" vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: '#584237', fontSize: 11 }}
                      axisLine={{ stroke: '#e0c0b1' }}
                      tickLine={false}
                      angle={-20}
                      textAnchor="end"
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fill: '#584237', fontSize: 11 }}
                      axisLine={{ stroke: '#e0c0b1' }}
                      tickLine={false}
                    />
                    <Tooltip content={renderTooltip} cursor={{ fill: 'rgba(249, 115, 22, 0.05)' }} />
                    <Bar dataKey="Recipes" radius={[4, 4, 0, 0]}>
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Cuisine distribution */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-outline-variant/20 shadow-sm flex flex-col h-[400px]">
              <h3 className="text-lg font-bold text-foreground font-display mb-6">
                Top Recipes by Cuisine
              </h3>
              <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cuisineData} margin={{ bottom: 20 }} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f6ded3" horizontal={false} />
                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{ fill: '#584237', fontSize: 11 }}
                      axisLine={{ stroke: '#e0c0b1' }}
                      tickLine={false}
                    />
                    <YAxis
                      dataKey="name"
                      type="category"
                      tick={{ fill: '#584237', fontSize: 11 }}
                      axisLine={{ stroke: '#e0c0b1' }}
                      tickLine={false}
                      width={100}
                    />
                    <Tooltip content={renderTooltip} cursor={{ fill: 'rgba(249, 115, 22, 0.05)' }} />
                    <Bar dataKey="Recipes" radius={[0, 4, 4, 0]}>
                      {cuisineData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={chartColors[(index + 3) % chartColors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
