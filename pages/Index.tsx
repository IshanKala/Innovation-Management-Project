
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useRestaurants } from '@/hooks/useRestaurants';
import RestaurantCard from '@/components/ui/RestaurantCard';
import Layout from '@/components/layout/Layout';
import { UtensilsCrossed, Star, Clock, Shield, ChevronRight, TrendingUp, Gift, Award } from 'lucide-react';

const Index = () => {
  const { restaurants, loading } = useRestaurants(true);
  const featuredRestaurants = restaurants.slice(0, 3);

  return (
    <Layout>
      {/* Hero Section with Enhanced Design */}
      <section className="relative bg-gradient-to-r from-orange-500 to-red-600 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-y-0 left-1/4 w-1/2">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="absolute transform -rotate-45" style={{ 
                top: `${i * 10}%`, 
                left: `${Math.sin(i) * 100}px`,
                width: `${Math.max(20, Math.random() * 50)}px`,
                height: `${Math.max(20, Math.random() * 50)}px`,
                borderRadius: '50%',
                backgroundColor: 'white'
              }}></div>
            ))}
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 space-y-6 mb-10 md:mb-0">
              <div className="inline-block bg-white/20 text-white rounded-full px-4 py-1 text-sm font-medium mb-4 backdrop-blur-sm">
                <span className="mr-2">🔥</span> 
                Fastest Delivery in Town
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white animate-entrance">
                Delicious Food, <br/>
                <span className="text-yellow-300">Delivered To Your Door</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-md animate-entrance" style={{animationDelay: '0.2s'}}>
                Order from your favorite local restaurants with easy online ordering and fast delivery to your doorstep.
              </p>
              <div className="pt-4 flex flex-wrap gap-4 animate-entrance" style={{animationDelay: '0.3s'}}>
                <Button size="lg" asChild className="bg-white text-orange-600 hover:bg-gray-100">
                  <Link to="/restaurants">
                    Order Now
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-white border-white hover:bg-white/20">
                  <Link to="/register">
                    Join as Restaurant
                  </Link>
                </Button>
              </div>
              <div className="flex gap-6 pt-6">
                <div className="flex items-center text-white/90">
                  <Star className="h-5 w-5 mr-2 text-yellow-300" />
                  <div className="text-sm">
                    <div className="font-semibold">4.8 Rating</div>
                    <div className="text-white/70">10k+ Reviews</div>
                  </div>
                </div>
                <div className="flex items-center text-white/90">
                  <Clock className="h-5 w-5 mr-2 text-yellow-300" />
                  <div className="text-sm">
                    <div className="font-semibold">30 Min</div>
                    <div className="text-white/70">Quick Delivery</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="rounded-xl overflow-hidden shadow-2xl transform translate-y-4 translate-x-2 rotate-2 transition-transform hover:rotate-6 hover:scale-105">
                  <img 
                    src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb" 
                    alt="Delicious Food" 
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 rounded-xl overflow-hidden shadow-xl w-48 transition-transform hover:scale-110">
                  <img 
                    src="https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb" 
                    alt="Food delivery" 
                    className="w-full h-36 object-cover"
                  />
                </div>
                <div className="absolute -top-6 right-0 bg-white rounded-xl p-3 shadow-lg transform rotate-12 transition-transform hover:rotate-0">
                  <div className="flex items-center">
                    <div className="bg-green-100 p-2 rounded-full">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="ml-2">
                      <div className="text-xs text-gray-500">New orders</div>
                      <div className="font-bold">+24.5%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120">
            <path fill="#fff" fillOpacity="1" d="M0,96L80,85.3C160,75,320,53,480,53.3C640,53,800,75,960,80C1120,85,1280,75,1360,69.3L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* How It Works - Updated with modern design */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-foodOrange font-semibold">SIMPLE STEPS</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">How It Works</h2>
            <p className="text-gray-600">Get your favorite food in 3 simple steps</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center transition-transform hover:-translate-y-2">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-orange-500 to-red-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold">
                  1
                </div>
              </div>
              <div className="mb-6 mt-6 mx-auto bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center">
                <UtensilsCrossed className="h-8 w-8 text-foodOrange" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Choose a Restaurant</h3>
              <p className="text-gray-600">Browse through our wide selection of restaurants and cuisines in your area.</p>
              <Link to="/restaurants" className="inline-flex items-center mt-4 text-foodOrange font-medium">
                Find Restaurants <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            
            <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center transition-transform hover:-translate-y-2">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-orange-500 to-red-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold">
                  2
                </div>
              </div>
              <div className="mb-6 mt-6 mx-auto bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center">
                <Star className="h-8 w-8 text-foodOrange" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Select Your Food</h3>
              <p className="text-gray-600">Pick your favorite dishes from the restaurant's menu with just a few clicks.</p>
              <span className="inline-flex items-center mt-4 text-foodOrange font-medium">
                Browse Menus <ChevronRight className="h-4 w-4 ml-1" />
              </span>
            </div>
            
            <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center transition-transform hover:-translate-y-2">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-orange-500 to-red-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold">
                  3
                </div>
              </div>
              <div className="mb-6 mt-6 mx-auto bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center">
                <Clock className="h-8 w-8 text-foodOrange" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Receive Your Order</h3>
              <p className="text-gray-600">Get your food delivered to your doorstep quickly and efficiently.</p>
              <span className="inline-flex items-center mt-4 text-foodOrange font-medium">
                Track Order <ChevronRight className="h-4 w-4 ml-1" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Restaurants - with enhanced styling */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <div>
              <span className="text-foodOrange font-semibold">TOP PICKS</span>
              <h2 className="text-3xl font-bold mt-2">Featured Restaurants</h2>
            </div>
            <Link 
              to="/restaurants" 
              className="text-foodOrange hover:underline font-medium flex items-center"
            >
              View All <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="h-72 rounded-lg bg-gray-200 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredRestaurants.map(restaurant => (
                <div key={restaurant.id} className="animate-entrance" style={{animationDelay: `${0.1 * (parseInt(restaurant.id))}s`}}>
                  <RestaurantCard restaurant={restaurant} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section - Enhanced */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-foodOrange font-semibold">WHY CHOOSE US</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">Why Choose Bite by Bite</h2>
            <p className="text-gray-600">Our platform offers the best experience for food delivery service</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 transition-transform hover:-translate-y-1">
              <div className="flex items-start">
                <div className="mr-4 bg-orange-100 p-3 rounded-full">
                  <Shield className="h-6 w-6 text-foodOrange" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
                  <p className="text-gray-600">
                    We partner with the best restaurants to ensure that you receive high-quality food every time.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 transition-transform hover:-translate-y-1">
              <div className="flex items-start">
                <div className="mr-4 bg-orange-100 p-3 rounded-full">
                  <Clock className="h-6 w-6 text-foodOrange" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                  <p className="text-gray-600">
                    Our efficient delivery system ensures that your food arrives hot and fresh, as quickly as possible.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 transition-transform hover:-translate-y-1">
              <div className="flex items-start">
                <div className="mr-4 bg-orange-100 p-3 rounded-full">
                  <Award className="h-6 w-6 text-foodOrange" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Huge Selection</h3>
                  <p className="text-gray-600">
                    Choose from a wide variety of restaurants and cuisines to satisfy any craving at any time.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 transition-transform hover:-translate-y-1">
              <div className="flex items-start">
                <div className="mr-4 bg-orange-100 p-3 rounded-full">
                  <Gift className="h-6 w-6 text-foodOrange" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Special Offers</h3>
                  <p className="text-gray-600">
                    Enjoy exclusive deals, discounts and promotions from your favorite restaurants through our platform.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-orange-500 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="absolute rounded-full" style={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%`,
              width: `${Math.max(60, Math.random() * 120)}px`,
              height: `${Math.max(60, Math.random() * 120)}px`,
              border: '2px solid white',
              transform: `scale(${0.5 + Math.random() * 0.5})`
            }}></div>
          ))}
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block bg-white/20 text-white rounded-full px-4 py-1 text-sm font-medium mb-6 backdrop-blur-sm">
            <span className="mr-2">🚀</span> 
            Join Over 100,000 Happy Customers
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Order Delicious Food?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Join thousands of satisfied customers who order their favorite meals through Bite by Bite.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-white text-orange-600 hover:bg-gray-100">
              <Link to="/restaurants">
                Browse Restaurants
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-white border-white hover:bg-white/20">
              <Link to="/register">
                Create an Account
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
