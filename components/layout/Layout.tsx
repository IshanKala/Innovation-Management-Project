
import React, { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import CartDisplay from '../cart/CartDisplay';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="fixed bottom-6 right-6 z-50 shadow-lg rounded-full">
        <CartDisplay />
      </div>
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
