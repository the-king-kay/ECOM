'use client';

import React, { useState, useEffect } from 'react';
import { IUser } from '@/models/User';

const UserManagementPage = () => {
  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('/api/admin/users');
        if (response.ok) {
          const data = await response.json();
          setUsers(data);
        }
      } catch (error) {
        console.error('Failed to fetch users', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleApprove = (userId: string) => {
    alert(`User ${userId} approved! (Functionality to be implemented)`);
  };

  const handleSuspend = (userId: string) => {
    alert(`User ${userId} suspended! (Functionality to be implemented)`);
  };

  if (loading) {
    return <p className="text-center py-12">Loading users...</p>;
  }

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Users</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="py-2">Name</th>
              <th className="py-2">Email</th>
              <th className="py-2">Role</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b">
                <td className="py-4">{user.name}</td>
                <td className="py-4">{user.email}</td>
                <td className="py-4">{user.role}</td>
                <td className="py-4">
                  {user.role === 'artist' && ( // Assuming artists need approval
                    <button onClick={() => handleApprove(user._id)} className="text-green-600 hover:underline mr-4">Approve</button>
                  )}
                  <button onClick={() => handleSuspend(user._id)} className="text-red-600 hover:underline">Suspend</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagementPage;
