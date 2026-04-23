
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader, User, Store } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { UserRole } from '@/types';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('customer');
  const [isLoading, setIsLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    // Validate passwords match
    if (password !== confirmPassword) {
      setPasswordError("Passwords don't match");
      return;
    }
    
    setPasswordError('');
    setIsLoading(true);
    
    try {
      const success = await register(name, email, password, role);
      if (success) {
        navigate('/');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <div className="flex justify-center items-center min-h-[calc(100vh-200px)] p-4">
        <Card className="w-full max-w-md animate-entrance">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">Create an account</CardTitle>
            <CardDescription className="text-center">
              Enter your details to create a new account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                {passwordError && (
                  <p className="text-sm text-red-500">{passwordError}</p>
                )}
              </div>
              
              <div className="space-y-3 mt-6">
                <Label className="text-base font-medium">I am registering as a</Label>
                <RadioGroup 
                  defaultValue="customer" 
                  value={role}
                  onValueChange={(value) => setRole(value as UserRole)}
                  className="grid grid-cols-1 gap-4"
                >
                  <div className={`flex items-center border rounded-lg p-4 cursor-pointer ${
                    role === 'customer' ? 'border-primary bg-primary/5' : 'hover:bg-gray-50'
                  }`}>
                    <RadioGroupItem value="customer" id="customer" className="mr-3" />
                    <div className="flex items-center">
                      <User className={`mr-2 h-5 w-5 ${role === 'customer' ? 'text-primary' : 'text-gray-500'}`} />
                      <Label htmlFor="customer" className={`font-medium ${role === 'customer' ? 'text-primary' : ''}`}>
                        Customer
                      </Label>
                    </div>
                    <p className="text-sm text-gray-500 ml-8">Order food from your favorite restaurants</p>
                  </div>
                  
                  <div className={`flex items-center border rounded-lg p-4 cursor-pointer ${
                    role === 'restaurant' ? 'border-primary bg-primary/5' : 'hover:bg-gray-50'
                  }`}>
                    <RadioGroupItem value="restaurant" id="restaurant" className="mr-3" />
                    <div className="flex items-center">
                      <Store className={`mr-2 h-5 w-5 ${role === 'restaurant' ? 'text-primary' : 'text-gray-500'}`} />
                      <Label htmlFor="restaurant" className={`font-medium ${role === 'restaurant' ? 'text-primary' : ''}`}>
                        Restaurant Owner
                      </Label>
                    </div>
                    <p className="text-sm text-gray-500 ml-8">List your restaurant and grow your business</p>
                  </div>
                </RadioGroup>
              </div>
              
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  'Register'
                )}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="text-center">
            <div className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="text-primary underline-offset-4 hover:underline">
                Log in
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </Layout>
  );
};

export default Register;
