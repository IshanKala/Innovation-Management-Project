
import { useState, useEffect } from 'react';
import { MenuItem } from '@/types';
import { menuItems as mockMenuItems } from '@/data/mockData';

export const useRestaurantMenu = (restaurantId: string) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 600));
        
        const restaurantMenu = mockMenuItems
          .filter(item => item.restaurantId === restaurantId)
          .map(item => ({
            ...item,
            // Ensure we have a valid image URL, otherwise set to empty string
            // so our onError handler can provide a fallback
            imageUrl: item.imageUrl || ''
          }));
        
        setMenuItems(restaurantMenu);
        setError(null);
      } catch (err) {
        console.error('Error fetching restaurant menu:', err);
        setError('Failed to load menu');
      } finally {
        setLoading(false);
      }
    };

    if (restaurantId) {
      fetchMenu();
    }
  }, [restaurantId]);

  return { menuItems, loading, error };
};
