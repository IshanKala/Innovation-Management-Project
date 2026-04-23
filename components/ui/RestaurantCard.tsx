
import React from 'react';
import { Link } from 'react-router-dom';
import { Restaurant } from '@/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Clock, Star } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  return (
    <Link to={`/restaurants/${restaurant.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={restaurant.imageUrl} 
            alt={restaurant.name} 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
        <CardContent className="pt-4">
          <h3 className="text-lg font-semibold">{restaurant.name}</h3>
          <p className="text-gray-600 text-sm">{restaurant.cuisineType}</p>
          <p className="text-gray-500 text-sm mt-1 line-clamp-2">{restaurant.description}</p>
        </CardContent>
        <CardFooter className="border-t pt-3 flex items-center justify-between">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-500 mr-1 fill-yellow-500" />
            <span className="text-sm font-medium">{restaurant.rating}</span>
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 text-gray-500 mr-1" />
            <span className="text-sm text-gray-600">{restaurant.deliveryTime}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default RestaurantCard;
