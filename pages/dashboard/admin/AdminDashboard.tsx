
import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Restaurant } from '@/types';
import { restaurants as mockRestaurants } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { ShieldCheck, ShieldX, Users, Store, ClipboardCheck, Search } from 'lucide-react';
import Layout from '@/components/layout/Layout';

const AdminDashboard = () => {
  const { auth } = useAuth();
  const { toast } = useToast();
  const [restaurants, setRestaurants] = useState<Restaurant[]>(mockRestaurants);
  
  const pendingRestaurants = restaurants.filter(r => !r.approved);
  const approvedRestaurants = restaurants.filter(r => r.approved);
  
  const handleApproveRestaurant = (restaurantId: string) => {
    setRestaurants(prevRestaurants => 
      prevRestaurants.map(restaurant => 
        restaurant.id === restaurantId 
          ? { ...restaurant, approved: true }
          : restaurant
      )
    );
    
    toast({
      title: "Restaurant approved",
      description: "The restaurant has been approved successfully.",
    });
  };
  
  const handleRejectRestaurant = (restaurantId: string) => {
    // In a real application, you might want to add a rejection reason and notification
    setRestaurants(prevRestaurants => 
      prevRestaurants.filter(restaurant => restaurant.id !== restaurantId)
    );
    
    toast({
      title: "Restaurant rejected",
      description: "The restaurant has been rejected and removed from the system.",
    });
  };
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        
        {/* Admin Info Banner */}
        <div className="mb-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="flex items-center">
            <div className="mr-6">
              <ShieldCheck className="h-12 w-12" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-2">Welcome, {auth.user?.name}!</h2>
              <p>You have {pendingRestaurants.length} pending restaurant approvals.</p>
            </div>
          </div>
        </div>
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Restaurants
              </CardTitle>
              <Store className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {approvedRestaurants.length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Approvals
              </CardTitle>
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {pendingRestaurants.length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Users
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                25
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Restaurant Management */}
        <Tabs defaultValue="pending" className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">Restaurant Management</h2>
            <TabsList>
              <TabsTrigger value="pending">
                Pending Approvals
                {pendingRestaurants.length > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {pendingRestaurants.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="approved">Approved Restaurants</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="pending">
            {pendingRestaurants.length === 0 ? (
              <Card className="p-6 text-center">
                <ShieldCheck className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-500">No pending restaurant approvals.</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {pendingRestaurants.map(restaurant => (
                  <Card key={restaurant.id}>
                    <div className="flex flex-col md:flex-row">
                      <div className="w-full md:w-1/4 h-40 md:h-auto">
                        <img 
                          src={restaurant.imageUrl} 
                          alt={restaurant.name} 
                          className="w-full h-full object-cover md:rounded-l-lg"
                        />
                      </div>
                      <div className="p-6 flex-grow">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-semibold">{restaurant.name}</h3>
                            <p className="text-gray-500">{restaurant.cuisineType}</p>
                          </div>
                          <Badge variant="outline" className="bg-yellow-100 text-yellow-800">
                            Pending
                          </Badge>
                        </div>
                        <p className="text-gray-700 mt-2 mb-4">{restaurant.description}</p>
                        <div className="text-sm text-gray-500 mb-4">
                          <div><strong>Address:</strong> {restaurant.address}</div>
                          <div><strong>Owner ID:</strong> {restaurant.ownerId}</div>
                        </div>
                        <div className="flex space-x-3">
                          <Button 
                            onClick={() => handleApproveRestaurant(restaurant.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <ShieldCheck className="h-4 w-4 mr-2" />
                            Approve
                          </Button>
                          <Button 
                            variant="destructive"
                            onClick={() => handleRejectRestaurant(restaurant.id)}
                          >
                            <ShieldX className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="approved">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="text"
                  placeholder="Search restaurants..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
            
            {approvedRestaurants.length === 0 ? (
              <Card className="p-6 text-center">
                <Store className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-500">No approved restaurants yet.</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {approvedRestaurants.map(restaurant => (
                  <Card key={restaurant.id}>
                    <div className="flex h-32">
                      <div className="w-1/3">
                        <img 
                          src={restaurant.imageUrl} 
                          alt={restaurant.name} 
                          className="w-full h-full object-cover rounded-l-lg"
                        />
                      </div>
                      <div className="w-2/3 p-4 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between">
                            <h3 className="font-semibold">{restaurant.name}</h3>
                            <Badge variant="outline" className="bg-green-100 text-green-800">
                              Approved
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500">{restaurant.cuisineType}</p>
                        </div>
                        <div className="flex justify-end">
                          <Button size="sm" variant="outline">View Details</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
