'use client';

import React, { useState, useEffect } from 'react';
import { IArtwork } from '@/models/Artwork';

const ArtworkManagementPage = () => {
  const [artworks, setArtworks] = useState<IArtwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const response = await fetch('/api/admin/artworks');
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

  const handleRemove = (artworkId: string) => {
    alert(`Artwork ${artworkId} removed! (Functionality to be implemented)`);
  };

  if (loading) {
    return <p className="text-center py-12">Loading artworks...</p>;
  }

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Artworks</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="py-2">Title</th>
              <th className="py-2">Artist</th>
              <th className="py-2">Price</th>
              <th className="py-2">Status</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {artworks.map((artwork) => (
              <tr key={artwork._id} className="border-b">
                <td className="py-4">{artwork.title}</td>
                <td className="py-4">{artwork.artistId.name}</td>
                <td className="py-4">${artwork.price.toFixed(2)}</td>
                <td className="py-4">{artwork.status}</td>
                <td className="py-4">
                  <button onClick={() => handleRemove(artwork._id)} className="text-red-600 hover:underline">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ArtworkManagementPage;
