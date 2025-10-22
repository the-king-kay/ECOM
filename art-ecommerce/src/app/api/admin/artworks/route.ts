import { NextResponse } from 'next/server';
import { auth } from '@/../auth';
import dbConnect from '@/lib/db';
import Artwork from '@/models/Artwork';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const artworks = await Artwork.find({}).populate('artistId', 'name');
    return NextResponse.json(artworks, { status: 200 });
  } catch (error) {
    console.error('Error fetching artworks:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
