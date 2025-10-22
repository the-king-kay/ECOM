import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <p className="text-gray-500">&copy; 2024 Art Marketplace. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-500 hover:text-gray-700">Facebook</a>
            <a href="#" className="text-gray-500 hover:text-gray-700">Twitter</a>
            <a href="#" className="text-gray-500 hover:text-gray-700">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
