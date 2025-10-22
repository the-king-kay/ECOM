import React from 'react';
import Link from 'next/link';
import { auth } from '@/../auth';
import { redirect } from 'next/navigation';

const ArtistDashboardPage = async () => {
  const session = await auth();

  if (!session || session.user.role !== 'artist') {
    // This is a server-side check. Middleware should also protect this route.
    // redirect('/login');
  }

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Artist Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Manage Artworks</h2>
          <p className="text-gray-600 mb-4">View, edit, or delete your artwork listings.</p>
          <Link href="/dashboard/artworks" className="text-blue-600 hover:underline">
            View My Artworks
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Upload New Artwork</h2>
          <p className="text-gray-600 mb-4">Add a new piece to your collection for sale.</p>
          <Link href="/dashboard/artworks/new" className="text-blue-600 hover:underline">
            Upload Artwork
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Sales Analytics</h2>
          <p className="text-gray-600 mb-4">Review your sales and performance.</p>
          <Link href="/dashboard/analytics" className="text-blue-600 hover:underline">
            View Analytics
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ArtistDashboardPage;
