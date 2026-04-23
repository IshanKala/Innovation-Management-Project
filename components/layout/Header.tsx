
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/context/AuthContext';
import { Menu, ShoppingBag, LogOut, User } from 'lucide-react';

const Header: React.FC = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();
  const { user, isAuthenticated, role } = auth;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardPath = () => {
    switch (role) {
      case 'admin':
        return '/admin';
      case 'restaurant':
        return '/restaurant';
      case 'customer':
        return '/customer';
      default:
        return '/';
    }
  };

  return (
    <header className="bg-white shadow-sm py-4 px-4 md:px-6 sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <ShoppingBag className="h-6 w-6 text-foodOrange" />
          <span className="font-bold text-xl">Bite by Bite</span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="hover:text-foodOrange transition-colors">Home</Link>
          <Link to="/restaurants" className="hover:text-foodOrange transition-colors">Restaurants</Link>
          {isAuthenticated ? (
            <>
              <Link to={getDashboardPath()} className="hover:text-foodOrange transition-colors">
                Dashboard
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="cursor-pointer">
                    <AvatarImage src={user?.imageUrl} />
                    <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem className="cursor-pointer" onClick={() => navigate(`${getDashboardPath()}/profile`)}>
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => navigate('/login')}>Log In</Button>
              <Button variant="default" onClick={() => navigate('/register')}>Sign Up</Button>
            </>
          )}
        </div>

        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px]">
              <DropdownMenuItem asChild>
                <Link to="/">Home</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/restaurants">Restaurants</Link>
              </DropdownMenuItem>
              
              {isAuthenticated ? (
                <>
                  <DropdownMenuItem asChild>
                    <Link to={getDashboardPath()}>Dashboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to={`${getDashboardPath()}/profile`}>Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout}>
                    Logout
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem asChild>
                    <Link to="/login">Log In</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/register">Sign Up</Link>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;
