'use client';

import ArtworkCard from '@/components/ArtworkCard';
import React, { useState, useEffect } from 'react';
import { IArtwork } from '@/models/Artwork';

const MarketplacePage = () => {
  const [artworks, setArtworks] = useState<IArtwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const response = await fetch('/api/artworks');
        if (response.ok) {
          const data = await response.json();
          setArtworks(data);
        }
      } catch (error) {
        console.error('Failed to fetch artworks', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArtworks();
  }, []);

  if (loading) {
    return <p className="text-center py-12">Loading artworks...</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 my-8">Explore Artworks</h1>
      {artworks.length === 0 ? (
        <p className="text-center">No artworks found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork._id} artwork={artwork} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MarketplacePage;
