import { NextResponse } from 'next/server';
import { auth } from '@/../auth';
import dbConnect from '@/lib/db';
import Artwork from '@/models/Artwork';

export async function GET() {
  try {
    await dbConnect();
    const artworks = await Artwork.find({}).populate('artistId', 'name');
    return NextResponse.json(artworks, { status: 200 });
  } catch (error) {
    console.error('Error fetching artworks:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== 'artist') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const { title, description, category, price, stock, images } = await req.json();

    if (!title || !description || !category || !price || !stock || !images) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const newArtwork = await Artwork.create({
      artistId: session.user.id,
      title,
      description,
      category,
      price,
      stock,
      images,
    });

    return NextResponse.json({ message: 'Artwork created successfully', artwork: newArtwork }, { status: 201 });
  } catch (error) {
    console.error('Error creating artwork:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
