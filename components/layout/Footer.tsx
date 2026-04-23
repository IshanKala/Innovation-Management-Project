
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, ChefHat } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white pt-10 pb-6">
      <div className="container mx-auto px-4">
        {/* Restaurant Partner CTA */}
        <div className="bg-gradient-to-r from-foodOrange to-amber-500 rounded-lg p-6 mb-8 shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <ChefHat className="h-10 w-10 mr-4 text-white" />
              <div>
                <h3 className="text-xl font-bold text-white">Own a Restaurant?</h3>
                <p className="text-white text-opacity-90 max-w-md">
                  Join our platform and reach more customers. Grow your business with Bite by Bite.
                </p>
              </div>
            </div>
            <Button asChild variant="default" className="bg-white text-foodOrange hover:bg-gray-100">
              <Link to="/register">Join as Restaurant Partner</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Bite by Bite</h3>
            <p className="text-gray-300 mb-4">
              Connecting hungry customers with the best local restaurants.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-foodOrange transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-foodOrange transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-foodOrange transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-foodOrange transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/restaurants" className="text-gray-300 hover:text-white transition-colors">
                  Restaurants
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">For Restaurants</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/register" className="text-gray-300 hover:text-white transition-colors font-medium">
                  Join as Partner
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Restaurant Success Stories
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Restaurant FAQs
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <address className="not-italic text-gray-300">
              <p>123 Main Street</p>
              <p>Foodville, FV 12345</p>
              <p className="mt-2">Email: info@bitebybite.com</p>
              <p>Phone: (555) 123-4567</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-6">
          <p className="text-center text-gray-400">
            &copy; {new Date().getFullYear()} Bite by Bite. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
