
import { useState, useEffect } from 'react';
import { Order } from '@/types';
import { orders as mockOrders } from '@/data/mockData';

export const useUserOrders = (userId: string) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 700));
        
        const userOrders = mockOrders.filter(
          order => order.customerId === userId
        );
        
        setOrders(userOrders);
        setError(null);
      } catch (err) {
        console.error('Error fetching user orders:', err);
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchOrders();
    }
  }, [userId]);

  return { orders, loading, error };
};
