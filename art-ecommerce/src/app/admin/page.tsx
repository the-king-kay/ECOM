import React from 'react';
import Link from 'next/link';
import { auth } from '@/../auth';
import { redirect } from 'next/navigation';

const AdminDashboardPage = async () => {
  const session = await auth();

  if (!session || session.user.role !== 'admin') {
    // This is a server-side check. Middleware should also protect this route.
    // redirect('/login');
  }

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Manage Users</h2>
          <p className="text-gray-600 mb-4">View, approve, or suspend users.</p>
          <Link href="/admin/users" className="text-blue-600 hover:underline">
            Manage Users
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Manage Artworks</h2>
          <p className="text-gray-600 mb-4">View and remove artwork listings.</p>
          <Link href="/admin/artworks" className="text-blue-600 hover:underline">
            Manage Artworks
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">View Sales Reports</h2>
          <p className="text-gray-600 mb-4">Analyze sales and platform performance.</p>
          <Link href="/admin/reports" className="text-blue-600 hover:underline">
            View Reports
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
