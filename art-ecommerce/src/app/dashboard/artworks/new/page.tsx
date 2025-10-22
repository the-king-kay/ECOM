'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const UploadArtworkPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    stock: '',
    images: '', // For simplicity, we'll take a single image URL for now
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/artworks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, images: [formData.images] }),
      });

      if (response.ok) {
        router.push('/dashboard/artworks');
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to upload artwork');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Upload New Artwork</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <div className="mb-4">
          <label htmlFor="title" className="block text-gray-700 font-semibold mb-2">Title</label>
          <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="block text-gray-700 font-semibold mb-2">Description</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full px-3 py-2 border rounded-md" required />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="category" className="block text-gray-700 font-semibold mb-2">Category</label>
            <input type="text" id="category" name="category" value={formData.category} onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
          </div>
          <div>
            <label htmlFor="price" className="block text-gray-700 font-semibold mb-2">Price ($)</label>
            <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="stock" className="block text-gray-700 font-semibold mb-2">Stock</label>
          <input type="number" id="stock" name="stock" value={formData.stock} onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
        </div>
        <div className="mb-6">
          <label htmlFor="images" className="block text-gray-700 font-semibold mb-2">Artwork Image URL</label>
          <input type="text" id="images" name="images" value={formData.images} onChange={handleChange} placeholder="https://example.com/image.jpg" className="w-full px-3 py-2 border rounded-md" required />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700" disabled={loading}>
          {loading ? 'Uploading...' : 'Upload Artwork'}
        </button>
      </form>
    </div>
  );
};

export default UploadArtworkPage;
