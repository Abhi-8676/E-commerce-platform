import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-4">LocalStore</h3>
            <p className="text-gray-400">Your trusted neighborhood store</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2 text-gray-400">
              <p className="cursor-pointer hover:text-white">About Us</p>
              <p className="cursor-pointer hover:text-white">Contact</p>
              <p className="cursor-pointer hover:text-white">FAQs</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Customer Service</h4>
            <div className="space-y-2 text-gray-400">
              <p className="cursor-pointer hover:text-white">Shipping Policy</p>
              <p className="cursor-pointer hover:text-white">Returns</p>
              <p className="cursor-pointer hover:text-white">Privacy Policy</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contact Us</h4>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+91 1234567890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@localstore.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Patna, Bihar</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2024 LocalStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}