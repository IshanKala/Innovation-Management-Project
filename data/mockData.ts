
import { Restaurant, MenuItem, Order, Review } from '@/types';

// Mock Restaurants
export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Bella Italia',
    ownerId: '2',
    approved: true,
    description: 'Authentic Italian cuisine with a modern twist.',
    address: '123 Main St, Foodville',
    cuisineType: 'Italian',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    rating: 4.7,
    deliveryTime: '25-35 min'
  },
  {
    id: '2',
    name: 'Sushi Master',
    ownerId: '4',
    approved: true,
    description: 'Fresh Japanese cuisine and premium sushi selection.',
    address: '456 Oak Ave, Foodville',
    cuisineType: 'Japanese',
    imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    rating: 4.9,
    deliveryTime: '20-30 min'
  },
  {
    id: '3',
    name: 'Burger Paradise',
    ownerId: '5',
    approved: true,
    description: 'Juicy burgers made with premium ingredients.',
    address: '789 Pine Rd, Foodville',
    cuisineType: 'American',
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    rating: 4.5,
    deliveryTime: '15-25 min'
  },
  {
    id: '4',
    name: 'Spice Paradise',
    ownerId: '6',
    approved: true,
    description: 'Authentic Indian cuisine with bold flavors.',
    address: '101 Curry Ln, Foodville',
    cuisineType: 'Indian',
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    rating: 4.6,
    deliveryTime: '30-40 min'
  },
  {
    id: '5',
    name: 'Taco Fiesta',
    ownerId: '7',
    approved: false,
    description: 'Authentic Mexican street food and refreshing margaritas.',
    address: '202 Salsa St, Foodville',
    cuisineType: 'Mexican',
    imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    rating: 4.3,
    deliveryTime: '20-30 min'
  }
];

// Mock Menu Items
export const menuItems: MenuItem[] = [
  // Bella Italia Menu Items
  {
    id: '1',
    restaurantId: '1',
    name: 'Margherita Pizza',
    price: 12.99,
    description: 'Classic pizza with tomato sauce, mozzarella, and basil.',
    category: 'Pizza',
    imageUrl: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    available: true
  },
  {
    id: '2',
    restaurantId: '1',
    name: 'Spaghetti Carbonara',
    price: 14.99,
    description: 'Pasta with eggs, cheese, pancetta, and black pepper.',
    category: 'Pasta',
    imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    available: true
  },
  {
    id: '3',
    restaurantId: '1',
    name: 'Tiramisu',
    price: 7.99,
    description: 'Classic Italian dessert with coffee-soaked ladyfingers.',
    category: 'Dessert',
    imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    available: true
  },
  
  // Sushi Master Menu Items
  {
    id: '4',
    restaurantId: '2',
    name: 'California Roll',
    price: 8.99,
    description: 'Crab, avocado, and cucumber rolled in rice and seaweed.',
    category: 'Sushi',
    imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    available: true
  },
  {
    id: '5',
    restaurantId: '2',
    name: 'Salmon Nigiri',
    price: 6.99,
    description: 'Fresh salmon on a hand-pressed rice ball.',
    category: 'Nigiri',
    imageUrl: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    available: true
  },
  {
    id: '6',
    restaurantId: '2',
    name: 'Miso Soup',
    price: 3.99,
    description: 'Traditional Japanese soup with tofu and seaweed.',
    category: 'Soup',
    imageUrl: 'https://images.unsplash.com/photo-1607301406035-3c7cd05fd864?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    available: true
  },
  
  // Burger Paradise Menu Items
  {
    id: '7',
    restaurantId: '3',
    name: 'Classic Cheeseburger',
    price: 10.99,
    description: 'Beef patty with cheddar cheese, lettuce, tomato, and special sauce.',
    category: 'Burger',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    available: true
  },
  {
    id: '8',
    restaurantId: '3',
    name: 'Sweet Potato Fries',
    price: 4.99,
    description: 'Crispy sweet potato fries with a side of aioli.',
    category: 'Sides',
    imageUrl: 'https://images.unsplash.com/photo-1604183667964-bce80ae1ed1d?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    available: true
  },
  {
    id: '9',
    restaurantId: '3',
    name: 'Chocolate Milkshake',
    price: 5.99,
    description: 'Rich and creamy chocolate milkshake topped with whipped cream.',
    category: 'Drinks',
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    available: true
  }
];

// Mock Orders
export const orders: Order[] = [
  {
    id: '1',
    customerId: '3',
    restaurantId: '1',
    status: 'delivered',
    totalPrice: 27.98,
    createdAt: '2023-04-05T18:30:00Z',
    items: [
      {
        id: '1',
        menuItemId: '1',
        menuItem: menuItems[0],
        quantity: 1,
        subtotal: 12.99
      },
      {
        id: '2',
        menuItemId: '2',
        menuItem: menuItems[1],
        quantity: 1,
        subtotal: 14.99
      }
    ],
    deliveryAddress: '123 Customer St, Foodville'
  },
  {
    id: '2',
    customerId: '3',
    restaurantId: '2',
    status: 'out_for_delivery',
    totalPrice: 19.97,
    createdAt: '2023-04-06T19:45:00Z',
    items: [
      {
        id: '3',
        menuItemId: '4',
        menuItem: menuItems[3],
        quantity: 1,
        subtotal: 8.99
      },
      {
        id: '4',
        menuItemId: '5',
        menuItem: menuItems[4],
        quantity: 1,
        subtotal: 6.99
      },
      {
        id: '5',
        menuItemId: '6',
        menuItem: menuItems[5],
        quantity: 1,
        subtotal: 3.99
      }
    ],
    deliveryAddress: '123 Customer St, Foodville'
  },
  {
    id: '3',
    customerId: '3',
    restaurantId: '3',
    status: 'pending',
    totalPrice: 21.97,
    createdAt: '2023-04-07T20:15:00Z',
    items: [
      {
        id: '6',
        menuItemId: '7',
        menuItem: menuItems[6],
        quantity: 1,
        subtotal: 10.99
      },
      {
        id: '7',
        menuItemId: '8',
        menuItem: menuItems[7],
        quantity: 1,
        subtotal: 4.99
      },
      {
        id: '8',
        menuItemId: '9',
        menuItem: menuItems[8],
        quantity: 1,
        subtotal: 5.99
      }
    ],
    deliveryAddress: '123 Customer St, Foodville'
  }
];

// Mock Reviews
export const reviews: Review[] = [
  {
    id: '1',
    customerId: '3',
    customerName: 'Customer',
    restaurantId: '1',
    rating: 5,
    comment: 'Excellent food and fast delivery!',
    createdAt: '2023-04-05T20:30:00Z'
  },
  {
    id: '2',
    customerId: '3',
    customerName: 'Customer',
    restaurantId: '2',
    rating: 4,
    comment: 'Sushi was fresh, but delivery took a bit longer than expected.',
    createdAt: '2023-04-06T21:45:00Z'
  },
  {
    id: '3',
    customerId: '8',
    customerName: 'Jane Smith',
    restaurantId: '1',
    rating: 5,
    comment: 'The pasta was amazing! Authentic Italian taste.',
    createdAt: '2023-04-04T19:15:00Z'
  },
  {
    id: '4',
    customerId: '9',
    customerName: 'Mike Johnson',
    restaurantId: '3',
    rating: 4,
    comment: 'Great burgers, but the fries could use a bit more salt.',
    createdAt: '2023-04-03T18:45:00Z'
  }
];
