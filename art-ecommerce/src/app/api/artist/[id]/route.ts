import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import Artwork from '@/models/Artwork';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    await dbConnect();
    const artistId = params.id;

    const artist = await User.findById(artistId);
    if (!artist || artist.role !== 'artist') {
      return NextResponse.json({ message: 'Artist not found' }, { status: 404 });
    }

    const artworks = await Artwork.find({ artistId });

    return NextResponse.json({ artist, artworks }, { status: 200 });
  } catch (error) {
    console.error('Error fetching artist data:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
