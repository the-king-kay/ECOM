import { NextResponse } from 'next/server';
import { auth } from '@/../auth';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import mongoose from 'mongoose';

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const { items, totalAmount } = await req.json();

    if (!items || !totalAmount) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const newOrder = await Order.create({
      buyerId: new mongoose.Types.ObjectId(session.user.id),
      items,
      totalAmount,
    });

    return NextResponse.json({ message: 'Order created successfully', order: newOrder }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
