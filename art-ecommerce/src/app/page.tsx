import Link from 'next/link';
import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome to the Art Marketplace
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Discover and purchase unique artworks from talented artists around the world.
      </p>
      <Link href="/artworks" className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-700 transition-colors">
        Shop Now
      </Link>
    </div>
  );
};

export default HomePage;
