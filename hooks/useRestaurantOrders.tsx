
import { useState, useEffect } from 'react';
import { Order } from '@/types';
import { orders as mockOrders } from '@/data/mockData';

export const useRestaurantOrders = (restaurantId: string) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 700));
        
        const restaurantOrders = mockOrders.filter(
          order => order.restaurantId === restaurantId
        );
        
        setOrders(restaurantOrders);
        setError(null);
      } catch (err) {
        console.error('Error fetching restaurant orders:', err);
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    if (restaurantId) {
      fetchOrders();
    }
  }, [restaurantId]);

  return { orders, loading, error };
};
