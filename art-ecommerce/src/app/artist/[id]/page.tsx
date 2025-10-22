'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import ArtworkCard from '@/components/ArtworkCard';
import { IArtwork } from '@/models/Artwork';
import { IUser } from '@/models/User';

const ArtistProfilePage = () => {
  const params = useParams();
  const artistId = params.id;
  const [artist, setArtist] = useState<IUser | null>(null);
  const [artworks, setArtworks] = useState<IArtwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!artistId) return;

    const fetchArtistData = async () => {
      try {
        const response = await fetch(`/api/artist/${artistId}`);
        if (response.ok) {
          const data = await response.json();
          setArtist(data.artist);
          setArtworks(data.artworks);
        }
      } catch (error) {
        console.error('Failed to fetch artist data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchArtistData();
  }, [artistId]);

  if (loading) {
    return <p className="text-center py-12">Loading artist profile...</p>;
  }

  if (!artist) {
    return <p className="text-center py-12">Artist not found.</p>;
  }

  return (
    <div className="py-12">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left">
        <img src={artist.profilePicture || 'https://via.placeholder.com/150'} alt={artist.name} className="w-32 h-32 rounded-full mb-6 md:mb-0 md:mr-8" />
        <div>
          <h1 className="text-4xl font-bold text-gray-800">{artist.name}</h1>
          <p className="text-lg text-gray-600 mt-2 max-w-2xl">{artist.bio || 'This artist has not provided a bio.'}</p>
        </div>
      </div>
      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Artworks by {artist.name}</h2>
        {artworks.length === 0 ? (
          <p>This artist has not uploaded any artworks yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {artworks.map((artwork) => (
              <ArtworkCard key={artwork._id} artwork={artwork} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArtistProfilePage;
