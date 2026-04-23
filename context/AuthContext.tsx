
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthState, User, UserRole } from '@/types';
import { useToast } from "@/components/ui/use-toast";

interface AuthContextType {
  auth: AuthState;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

const initialAuthState: AuthState = {
  user: null,
  isAuthenticated: false,
  role: null
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock users
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password',
    role: 'admin',
    imageUrl: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff'
  },
  {
    id: '2',
    name: 'Restaurant Owner',
    email: 'restaurant@example.com',
    password: 'password',
    role: 'restaurant',
    imageUrl: 'https://ui-avatars.com/api/?name=Restaurant+Owner&background=FF6B35&color=fff'
  },
  {
    id: '3',
    name: 'Customer',
    email: 'customer@example.com',
    password: 'password',
    role: 'customer',
    imageUrl: 'https://ui-avatars.com/api/?name=Customer&background=4CAF50&color=fff'
  }
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [auth, setAuth] = useState<AuthState>(initialAuthState);
  const { toast } = useToast();

  // Check for saved authentication on component mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('auth');
    if (savedAuth) {
      try {
        setAuth(JSON.parse(savedAuth));
      } catch (error) {
        console.error('Failed to parse auth from localStorage:', error);
        localStorage.removeItem('auth');
      }
    }
  }, []);

  // Mock login functionality
  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      const { password, ...userWithoutPassword } = user;
      const newAuthState: AuthState = {
        user: userWithoutPassword,
        isAuthenticated: true,
        role: user.role
      };
      
      setAuth(newAuthState);
      localStorage.setItem('auth', JSON.stringify(newAuthState));
      
      toast({
        title: "Login successful",
        description: `Welcome back, ${user.name}!`,
      });
      
      return true;
    }
    
    toast({
      variant: "destructive",
      title: "Login failed",
      description: "Invalid email or password",
    });
    
    return false;
  };

  // Mock register functionality
  const register = async (name: string, email: string, password: string, role: UserRole): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (mockUsers.some(u => u.email === email)) {
      toast({
        variant: "destructive",
        title: "Registration failed",
        description: "Email already exists",
      });
      return false;
    }
    
    // In a real app, this would be handled by the backend
    const newUser: User = {
      id: String(mockUsers.length + 1),
      name,
      email,
      password,
      role,
      imageUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=FF6B35&color=fff`
    };
    
    mockUsers.push(newUser);
    
    // Log in the user automatically after registration
    const { password: _, ...userWithoutPassword } = newUser;
    const newAuthState: AuthState = {
      user: userWithoutPassword,
      isAuthenticated: true,
      role: newUser.role
    };
    
    setAuth(newAuthState);
    localStorage.setItem('auth', JSON.stringify(newAuthState));
    
    toast({
      title: "Registration successful",
      description: `Welcome, ${name}!`,
    });
    
    return true;
  };

  // Handle logout
  const logout = () => {
    setAuth(initialAuthState);
    localStorage.removeItem('auth');
    toast({
      title: "Logged out",
      description: "You have been logged out successfully",
    });
  };

  return (
    <AuthContext.Provider value={{ auth, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
