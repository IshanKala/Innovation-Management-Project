
import React, { useState } from 'react';
import { useRestaurants } from '@/hooks/useRestaurants';
import RestaurantCard from '@/components/ui/RestaurantCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Loader, Search, Filter } from 'lucide-react';
import Layout from '@/components/layout/Layout';

const RestaurantList = () => {
  const { restaurants, loading, error } = useRestaurants();
  const [searchTerm, setSearchTerm] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState<string>('');

  // Extract unique cuisine types for filter
  const cuisineTypes = [...new Set(restaurants.map(r => r.cuisineType))];

  // Filter restaurants based on search term and cuisine filter
  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          restaurant.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCuisine = !cuisineFilter || restaurant.cuisineType === cuisineFilter;
    return matchesSearch && matchesCuisine;
  });

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Explore Restaurants</h1>
        
        {/* Search and Filter Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
              <Input
                placeholder="Search restaurants or cuisines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="w-full md:w-64">
              <Label htmlFor="cuisine-filter" className="sr-only">Filter by Cuisine</Label>
              <div className="flex">
                <select
                  id="cuisine-filter"
                  value={cuisineFilter}
                  onChange={(e) => setCuisineFilter(e.target.value)}
                  className="flex-grow border rounded-l px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Cuisines</option>
                  {cuisineTypes.map(cuisine => (
                    <option key={cuisine} value={cuisine}>{cuisine}</option>
                  ))}
                </select>
                <Button 
                  variant="outline" 
                  className="rounded-l-none"
                  onClick={() => setCuisineFilter('')}
                  disabled={!cuisineFilter}
                >
                  <Filter size={16} className="mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Restaurant Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-lg">Loading restaurants...</span>
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-500">
            <p>Error loading restaurants. Please try again later.</p>
          </div>
        ) : filteredRestaurants.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-gray-600">No restaurants found matching your criteria.</p>
            {(searchTerm || cuisineFilter) && (
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchTerm('');
                  setCuisineFilter('');
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map(restaurant => (
              <div key={restaurant.id} className="animate-entrance" style={{animationDelay: `${0.05 * (parseInt(restaurant.id))}s`}}>
                <RestaurantCard restaurant={restaurant} />
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default RestaurantList;
