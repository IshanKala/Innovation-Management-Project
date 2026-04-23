
import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useUserOrders } from '@/hooks/useUserOrders';
import OrderCard from '@/components/ui/OrderCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader, ShoppingBag, History, Clock, Package, ArrowUp, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Order } from '@/types';

const CustomerDashboard = () => {
  const { auth } = useAuth();
  const userId = auth.user?.id || '';
  const { orders, loading, error } = useUserOrders(userId);
  
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('active');
  const itemsPerPage = 4;
  
  // Group orders by status
  const pendingOrders = orders.filter(order => 
    ['pending', 'accepted', 'preparing', 'out_for_delivery'].includes(order.status)
  );
  const completedOrders = orders.filter(order => order.status === 'delivered');
  
  // Sort orders by date
  const sortedCompletedOrders = [...completedOrders].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
  });
  
  // Pagination logic
  const totalPages = Math.ceil(sortedCompletedOrders.length / itemsPerPage);
  const paginatedOrders = sortedCompletedOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  
  // Handles toggling the sort order
  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };
  
  // Rendered pages for pagination
  const renderPaginationItems = () => {
    const items = [];
    
    for (let i = 1; i <= totalPages; i++) {
      items.push(
        <PaginationItem key={i}>
          <PaginationLink 
            isActive={currentPage === i} 
            onClick={() => setCurrentPage(i)}
          >
            {i}
          </PaginationLink>
        </PaginationItem>
      );
    }
    
    return items;
  };
  
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };
  
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };
  
  const renderLoadingSkeleton = () => (
    <div className="animate-pulse space-y-4">
      {[...Array(2)].map((_, idx) => (
        <div key={idx} className="h-32 bg-gray-200 rounded-lg"></div>
      ))}
    </div>
  );
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Your Dashboard</h1>
        
        {/* Welcome Section */}
        <div className="mb-8 bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg p-6 text-white animate-fade-in">
          <h2 className="text-2xl font-semibold mb-2">Welcome back, {auth.user?.name || 'Customer'}!</h2>
          <p className="opacity-90">
            Track your orders, view your order history, and discover new restaurants.
          </p>
          <Button 
            className="mt-4 bg-white text-blue-600 hover:bg-gray-100 hover-scale" 
            asChild
          >
            <Link to="/restaurants">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Explore Restaurants
            </Link>
          </Button>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="hover-scale">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {loading ? (
                  <Loader className="h-6 w-6 animate-spin text-muted-foreground" />
                ) : (
                  pendingOrders.length
                )}
              </div>
            </CardContent>
          </Card>
          
          <Card className="hover-scale">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Previous Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">
                {loading ? (
                  <Loader className="h-6 w-6 animate-spin text-muted-foreground" />
                ) : (
                  completedOrders.length
                )}
              </div>
            </CardContent>
          </Card>
          
          <Card className="hover-scale">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Spent
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                {loading ? (
                  <Loader className="h-6 w-6 animate-spin text-muted-foreground" />
                ) : (
                  `$${orders.reduce((total, order) => total + order.totalPrice, 0).toFixed(2)}`
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Tabs for Orders */}
        <Tabs defaultValue="active" className="mb-8" onValueChange={(value) => setActiveTab(value)}>
          <TabsList className="grid w-full md:w-auto grid-cols-2 mb-6">
            <TabsTrigger value="active" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              <span>Active Orders</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="h-4 w-4" />
              <span>Order History</span>
            </TabsTrigger>
          </TabsList>
          
          {/* Active Orders Tab */}
          <TabsContent value="active" className="animate-fade-in">
            {loading ? renderLoadingSkeleton() : error ? (
              <Card className="p-4 text-center">
                <p className="text-red-500">Error loading your orders. Please try again later.</p>
              </Card>
            ) : pendingOrders.length === 0 ? (
              <Card className="p-6 text-center">
                <ShoppingBag className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-500 mb-4">You don't have any active orders.</p>
                <Button asChild className="hover-scale">
                  <Link to="/restaurants">Order Now</Link>
                </Button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
                {pendingOrders.map(order => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            )}
          </TabsContent>
          
          {/* Order History Tab */}
          <TabsContent value="history" className="animate-fade-in">
            {loading ? renderLoadingSkeleton() : error ? (
              <Card className="p-4 text-center">
                <p className="text-red-500">Error loading your order history. Please try again later.</p>
              </Card>
            ) : completedOrders.length === 0 ? (
              <Card className="p-6 text-center">
                <Clock className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-500">You don't have any completed orders yet.</p>
              </Card>
            ) : (
              <>
                <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <h2 className="text-xl font-bold mb-2 sm:mb-0">Order History</h2>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={toggleSortOrder}
                    className="flex items-center gap-1"
                  >
                    Sort by Date
                    {sortOrder === 'asc' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                  </Button>
                </div>
                
                <div className="hidden lg:block">
                  <Card>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Order #</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Restaurant</TableHead>
                          <TableHead>Items</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paginatedOrders.map(order => {
                          const orderDate = new Date(order.createdAt);
                          const formattedDate = new Intl.DateTimeFormat('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          }).format(orderDate);
                          
                          return (
                            <TableRow key={order.id} className="hover:bg-gray-50">
                              <TableCell className="font-medium">{order.id.substring(0, 8)}</TableCell>
                              <TableCell>{formattedDate}</TableCell>
                              <TableCell>
                                {/* Use the first item's restaurant name as a placeholder */}
                                {order.items[0]?.menuItem?.name.split(' ')[0]} Restaurant
                              </TableCell>
                              <TableCell>
                                {order.items.reduce((total, item) => total + item.quantity, 0)} items
                              </TableCell>
                              <TableCell className="text-right font-bold">
                                ${order.totalPrice.toFixed(2)}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </Card>
                </div>
                
                <div className="lg:hidden grid grid-cols-1 gap-4 mb-6">
                  {paginatedOrders.map(order => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </div>
                
                {totalPages > 1 && (
                  <Pagination className="mt-6">
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          onClick={handlePreviousPage} 
                          className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                        />
                      </PaginationItem>
                      
                      {renderPaginationItems()}
                      
                      <PaginationItem>
                        <PaginationNext 
                          onClick={handleNextPage} 
                          className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                )}
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default CustomerDashboard;
