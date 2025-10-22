'use client';

import Link from 'next/link';
import React from 'react';
import { IArtwork } from '@/models/Artwork';
import { useCart } from '@/context/CartContext';

interface ArtworkCardProps {
  artwork: IArtwork;
}

const ArtworkCard = ({ artwork }: ArtworkCardProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(artwork);
    // The alert was causing issues with the Playwright test, so it has been removed.
    // A more sophisticated notification system (e.g., a toast) would be a better UX.
  };

  return (
    <div className="bg-white border rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105 flex flex-col">
      <Link href={`/artworks/${artwork._id}`} className="block flex-grow">
        <img src={artwork.images[0]} alt={artwork.title} className="w-full h-64 object-cover" />
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800">{artwork.title}</h3>
          <p className="text-gray-600 mt-1">Artist Name</p> {/* Placeholder */}
          <p className="text-xl font-bold text-gray-900 mt-2">${artwork.price.toFixed(2)}</p>
        </div>
      </Link>
      <div className="p-4 pt-0">
        <button
          onClick={handleAddToCart}
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ArtworkCard;
