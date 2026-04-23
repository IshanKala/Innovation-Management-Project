
import { useState, useEffect } from 'react';
import { Restaurant } from '@/types';
import { restaurants as mockRestaurants } from '@/data/mockData';

export const useRestaurants = (approved: boolean = true) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRestaurants = async () => {
      setLoading(true);
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Filter restaurants based on approval status if specified
        const filteredRestaurants = approved 
          ? mockRestaurants.filter(r => r.approved)
          : mockRestaurants;
          
        setRestaurants(filteredRestaurants);
        setError(null);
      } catch (err) {
        console.error('Error fetching restaurants:', err);
        setError('Failed to load restaurants');
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [approved]);

  return { restaurants, loading, error };
};
