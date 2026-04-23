
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import RestaurantList from "./pages/restaurants/RestaurantList";
import RestaurantDetail from "./pages/restaurants/RestaurantDetail";
import CustomerDashboard from "./pages/dashboard/customer/CustomerDashboard";
import RestaurantDashboard from "./pages/dashboard/restaurant/RestaurantDashboard";
import AdminDashboard from "./pages/dashboard/admin/AdminDashboard";
import Checkout from "./pages/checkout/Checkout";

const queryClient = new QueryClient();

// Protected route component
const ProtectedRoute = ({ 
  children, 
  allowedRoles 
}: { 
  children: React.ReactNode, 
  allowedRoles: string[] 
}) => {
  const { auth } = useAuth();
  
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles && !allowedRoles.includes(auth.role || '')) {
    return <Navigate to="/" />;
  }
  
  return <>{children}</>;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Index />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/restaurants" element={<RestaurantList />} />
      <Route path="/restaurants/:id" element={<RestaurantDetail />} />
      <Route path="/checkout" element={<Checkout />} />
      
      {/* Protected Customer Routes */}
      <Route 
        path="/customer/*" 
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <Routes>
              <Route path="/" element={<CustomerDashboard />} />
              <Route path="*" element={<Navigate to="/customer" />} />
            </Routes>
          </ProtectedRoute>
        } 
      />
      
      {/* Protected Restaurant Routes */}
      <Route 
        path="/restaurant/*" 
        element={
          <ProtectedRoute allowedRoles={['restaurant']}>
            <Routes>
              <Route path="/" element={<RestaurantDashboard />} />
              <Route path="*" element={<Navigate to="/restaurant" />} />
            </Routes>
          </ProtectedRoute>
        } 
      />
      
      {/* Protected Admin Routes */}
      <Route 
        path="/admin/*" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Routes>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="*" element={<Navigate to="/admin" />} />
            </Routes>
          </ProtectedRoute>
        } 
      />
      
      {/* Catch-all Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <AppRoutes />
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
