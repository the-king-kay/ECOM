'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { usePaystackPayment } from 'react-paystack';
import { useRouter } from 'next/navigation';

const CheckoutPage = () => {
  const router = useRouter();
  const { cartItems, clearCart } = useCart();
  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
  });

  const config = {
    reference: (new Date()).getTime().toString(),
    email: formData.email,
    amount: totalAmount * 100, // Paystack amount is in kobo
    publicKey: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || '',
  };

  const initializePayment = usePaystackPayment(config);

  const onSuccess = async (reference: any) => {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems.map(item => ({
            artworkId: item._id,
            quantity: item.quantity,
            price: item.price,
          })),
          totalAmount,
        }),
      });

      if (response.ok) {
        alert('Payment successful and order saved!');
        clearCart();
        router.push('/dashboard'); // Redirect to a confirmation or dashboard page
      } else {
        alert('Payment was successful, but failed to save the order.');
      }
    } catch (error) {
      console.error('Failed to save order:', error);
      alert('An error occurred while saving your order.');
    }
  };

  const onClose = () => {
    console.log('closed');
  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && totalAmount > 0) {
      initializePayment({onSuccess, onClose});
    }
  };

  return (
    <div className="py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-semibold mb-6">Shipping Information</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" name="name" placeholder="Full Name" onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
            <input type="email" name="email" placeholder="Email Address" onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
            <input type="text" name="address" placeholder="Shipping Address" onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" name="city" placeholder="City" onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
              <input type="text" name="country" placeholder="Country" onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
            </div>
            <input type="text" name="postalCode" placeholder="Postal Code" onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
            <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 mt-4">
              Place Order
            </button>
          </form>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-6">Your Order</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            {cartItems.map((item) => (
              <div key={item._id} className="flex justify-between items-center mb-4">
                <span>{item.title} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <hr />
            <div className="flex justify-between items-center font-bold text-lg mt-4">
              <span>Total</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
