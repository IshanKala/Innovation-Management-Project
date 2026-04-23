
import React, { createContext, useContext, useReducer } from 'react';
import { MenuItem } from '@/types';
import { toast } from 'sonner';

// Define cart item type
export interface CartItem extends MenuItem {
  quantity: number;
}

// Define cart state
interface CartState {
  items: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
}

// Define cart actions
type CartAction = 
  | { type: 'ADD_ITEM'; payload: { item: MenuItem; restaurantId: string; restaurantName: string } }
  | { type: 'REMOVE_ITEM'; payload: { itemId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { itemId: string; quantity: number } }
  | { type: 'CLEAR_CART' };

// Initial cart state
const initialCartState: CartState = {
  items: [],
  restaurantId: null,
  restaurantName: null,
};

// Cart reducer function
const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { item, restaurantId, restaurantName } = action.payload;
      
      // Check if adding from a different restaurant
      if (state.restaurantId && state.restaurantId !== restaurantId) {
        toast.error("You can only order from one restaurant at a time");
        return state;
      }
      
      // Check if item already in cart
      const existingItemIndex = state.items.findIndex(cartItem => cartItem.id === item.id);
      
      if (existingItemIndex > -1) {
        // Update quantity if item exists
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + 1
        };
        
        return {
          ...state,
          items: updatedItems
        };
      } else {
        // Add new item
        return {
          ...state,
          items: [...state.items, { ...item, quantity: 1 }],
          restaurantId: restaurantId,
          restaurantName: restaurantName
        };
      }
    }
    
    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload.itemId),
        ...(state.items.length === 1 && { restaurantId: null, restaurantName: null })
      };
    }
    
    case 'UPDATE_QUANTITY': {
      const { itemId, quantity } = action.payload;
      
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(item => item.id !== itemId),
          ...(state.items.length === 1 && { restaurantId: null, restaurantName: null })
        };
      }
      
      return {
        ...state,
        items: state.items.map(item => 
          item.id === itemId ? { ...item, quantity } : item
        )
      };
    }
    
    case 'CLEAR_CART': {
      return initialCartState;
    }
    
    default:
      return state;
  }
};

// Create context
interface CartContextType {
  cart: CartState;
  addItem: (item: MenuItem, restaurantId: string, restaurantName: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Create provider
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, initialCartState);
  
  const addItem = (item: MenuItem, restaurantId: string, restaurantName: string) => {
    dispatch({ type: 'ADD_ITEM', payload: { item, restaurantId, restaurantName } });
    toast.success(`Added ${item.name} to your order`);
  };
  
  const removeItem = (itemId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { itemId } });
  };
  
  const updateQuantity = (itemId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { itemId, quantity } });
  };
  
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };
  
  // Calculate total item count
  const itemCount = cart.items.reduce((total, item) => total + item.quantity, 0);
  
  // Calculate total price
  const totalPrice = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  
  return (
    <CartContext.Provider value={{ 
      cart, 
      addItem, 
      removeItem, 
      updateQuantity, 
      clearCart,
      itemCount,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};

// Create hook
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
