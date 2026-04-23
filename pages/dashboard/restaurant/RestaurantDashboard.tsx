
import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { restaurants as mockRestaurants } from '@/data/mockData';
import { useRestaurantOrders } from '@/hooks/useRestaurantOrders';
import { useRestaurantMenu } from '@/hooks/useRestaurantMenu';
import OrderCard from '@/components/ui/OrderCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader, ShoppingBag, PlusCircle, ChefHat } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

const RestaurantDashboard = () => {
  const { auth } = useAuth();
  const userRestaurant = mockRestaurants.find(r => r.ownerId === auth.user?.id);
  
  const restaurantId = userRestaurant?.id || '';
  const { orders, loading: ordersLoading } = useRestaurantOrders(restaurantId);
  const { menuItems, loading: menuLoading } = useRestaurantMenu(restaurantId);
  
  // Group orders by status
  const pendingOrders = orders.filter(order => 
    ['pending', 'accepted', 'preparing'].includes(order.status)
  );
  const activeDeliveries = orders.filter(order => order.status === 'out_for_delivery');
  const completedOrders = orders.filter(order => order.status === 'delivered');
  
  if (!userRestaurant) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-3xl font-bold mb-6">Restaurant Dashboard</h1>
          <Card className="p-6">
            <ChefHat className="h-12 w-12 mx-auto text-gray-400 mb-3" />
            <p className="text-xl font-medium mb-2">You don't have a restaurant yet</p>
            <p className="text-gray-500 mb-6">
              To start receiving orders, you need to create a restaurant profile.
            </p>
            <Button>Create Restaurant</Button>
          </Card>
        </div>
      </Layout>
    );
  }
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Restaurant Dashboard</h1>
        
        {/* Restaurant Info */}
        <div className="mb-8 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg text-white">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-1/3">
              <img 
                src={userRestaurant.imageUrl} 
                alt={userRestaurant.name} 
                className="w-full h-full object-cover md:rounded-l-lg"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-2">{userRestaurant.name}</h2>
              <p className="opacity-90 mb-2">{userRestaurant.description}</p>
              <div className="mb-4">
                <div className="text-sm opacity-75">Address:</div>
                <div>{userRestaurant.address}</div>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
                  Edit Restaurant
                </Button>
                <Button asChild className="bg-white text-orange-600 hover:bg-gray-100">
                  <Link to="/restaurant/menu">
                    Manage Menu
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {ordersLoading ? (
                  <Loader className="h-6 w-6 animate-spin text-muted-foreground" />
                ) : (
                  pendingOrders.length
                )}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Deliveries
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {ordersLoading ? (
                  <Loader className="h-6 w-6 animate-spin text-muted-foreground" />
                ) : (
                  activeDeliveries.length
                )}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completed Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {ordersLoading ? (
                  <Loader className="h-6 w-6 animate-spin text-muted-foreground" />
                ) : (
                  completedOrders.length
                )}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Menu Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {menuLoading ? (
                  <Loader className="h-6 w-6 animate-spin text-muted-foreground" />
                ) : (
                  menuItems.length
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Pending Orders */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">Pending Orders</h2>
            <Button variant="outline" size="sm">
              View All Orders
            </Button>
          </div>
          
          {ordersLoading ? (
            <div className="animate-pulse space-y-4">
              {[...Array(2)].map((_, idx) => (
                <div key={idx} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          ) : pendingOrders.length === 0 ? (
            <Card className="p-6 text-center">
              <ShoppingBag className="h-12 w-12 mx-auto text-gray-400 mb-3" />
              <p className="text-gray-500">You don't have any pending orders right now.</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pendingOrders.map(order => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </div>
        
        {/* Menu Quick View */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">Menu Items</h2>
            <Button asChild>
              <Link to="/restaurant/menu/add">
                <PlusCircle className="h-4 w-4 mr-2" />
                Add Menu Item
              </Link>
            </Button>
          </div>
          
          {menuLoading ? (
            <div className="animate-pulse space-y-4">
              {[...Array(3)].map((_, idx) => (
                <div key={idx} className="h-24 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          ) : menuItems.length === 0 ? (
            <Card className="p-6 text-center">
              <ChefHat className="h-12 w-12 mx-auto text-gray-400 mb-3" />
              <p className="text-gray-500 mb-4">You don't have any menu items yet.</p>
              <Button asChild>
                <Link to="/restaurant/menu/add">Add Your First Menu Item</Link>
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.slice(0, 6).map(item => (
                <Card key={item.id}>
                  <div className="flex h-24">
                    <div className="w-1/3">
                      <img 
                        src={item.imageUrl} 
                        alt={item.name} 
                        className="w-full h-full object-cover rounded-l-lg"
                      />
                    </div>
                    <CardContent className="w-2/3 flex flex-col justify-center p-4">
                      <h3 className="font-semibold truncate">{item.name}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">{item.category}</span>
                        <span className="font-bold">${item.price.toFixed(2)}</span>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
              {menuItems.length > 6 && (
                <Link to="/restaurant/menu" className="flex items-center justify-center h-24 border-2 border-dashed rounded-lg border-gray-300 hover:border-primary transition-colors">
                  <span className="text-gray-500">View all {menuItems.length} items</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default RestaurantDashboard;
