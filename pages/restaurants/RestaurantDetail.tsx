
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Restaurant, MenuItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Clock, MapPin, Info } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { restaurants as mockRestaurants } from '@/data/mockData';
import { useRestaurantMenu } from '@/hooks/useRestaurantMenu';
import { useCart } from '@/context/CartContext';

const RestaurantDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const { menuItems, loading: loadingMenu } = useRestaurantMenu(id || '');
  const [menuCategories, setMenuCategories] = useState<string[]>([]);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchRestaurant = async () => {
      setLoading(true);
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const foundRestaurant = mockRestaurants.find(r => r.id === id);
        setRestaurant(foundRestaurant || null);
      } catch (err) {
        console.error('Error fetching restaurant:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRestaurant();
    }
  }, [id]);

  // Extract unique menu categories
  useEffect(() => {
    if (!loadingMenu && menuItems.length > 0) {
      const categories = [...new Set(menuItems.map(item => item.category))];
      setMenuCategories(categories);
    }
  }, [loadingMenu, menuItems]);

  const handleAddToOrder = (item: MenuItem) => {
    if (restaurant) {
      addItem(item, restaurant.id, restaurant.name);
    }
  };

  const getImagePlaceholder = (itemId: string) => {
    // Generate a consistent placeholder based on item ID
    const placeholderIndex = parseInt(itemId, 10) % 4;
    const placeholders = [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=300",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=300",
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=300",
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=300"
    ];
    return placeholders[placeholderIndex];
  };

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-64 bg-gray-300 rounded-lg mb-6"></div>
            <div className="h-10 bg-gray-300 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-2/3 mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="h-40 bg-gray-300 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!restaurant) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Restaurant not found</h1>
          <p>The restaurant you're looking for doesn't exist or has been removed.</p>
          <Button asChild className="mt-4">
            <a href="/restaurants">Back to Restaurants</a>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Restaurant Hero */}
        <div className="relative mb-8">
          <div className="h-64 md:h-80 rounded-lg overflow-hidden">
            <img 
              src={restaurant.imageUrl || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800"} 
              alt={restaurant.name} 
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800";
              }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
            <div className="text-white">
              <h1 className="text-3xl md:text-4xl font-bold">{restaurant.name}</h1>
              <div className="flex items-center mt-2">
                <div className="flex items-center mr-4">
                  <Star className="h-5 w-5 text-yellow-400 fill-yellow-400 mr-1" />
                  <span>{restaurant.rating}</span>
                </div>
                <div className="flex items-center mr-4">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{restaurant.deliveryTime}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{restaurant.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Restaurant Info */}
        <div className="mb-8">
          <div className="flex items-start">
            <Info className="h-5 w-5 text-gray-500 mr-2 mt-1" />
            <p className="text-gray-700">{restaurant.description}</p>
          </div>
        </div>
        
        {/* Menu */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Menu</h2>
          
          {loadingMenu ? (
            <div className="animate-pulse space-y-4">
              {[...Array(3)].map((_, idx) => (
                <div key={idx} className="h-24 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          ) : menuItems.length === 0 ? (
            <p className="text-gray-500">No menu items available for this restaurant.</p>
          ) : (
            <Tabs defaultValue={menuCategories[0] || ''}>
              <TabsList className="mb-6">
                {menuCategories.map(category => (
                  <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                ))}
              </TabsList>
              
              {menuCategories.map(category => (
                <TabsContent key={category} value={category}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {menuItems
                      .filter(item => item.category === category)
                      .map(item => (
                        <Card key={item.id} className="overflow-hidden">
                          <div className="flex">
                            <div className="w-1/3 h-24">
                              <img 
                                src={item.imageUrl} 
                                alt={item.name} 
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src = getImagePlaceholder(item.id);
                                }}
                                loading="lazy"
                              />
                            </div>
                            <CardContent className="w-2/3 p-4">
                              <div className="flex justify-between mb-1">
                                <h3 className="font-semibold">{item.name}</h3>
                                <span className="font-bold">${item.price.toFixed(2)}</span>
                              </div>
                              <p className="text-sm text-gray-500 mb-3 line-clamp-2">{item.description}</p>
                              <Button size="sm" onClick={() => handleAddToOrder(item)}>Add to Order</Button>
                            </CardContent>
                          </div>
                        </Card>
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default RestaurantDetail;
