import mongoose, { Schema, Document } from 'mongoose';

export interface IArtwork extends Document {
  artistId: mongoose.Schema.Types.ObjectId;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  images: string[];
  tags?: string[];
  status: 'active' | 'sold' | 'hidden';
}

const ArtworkSchema: Schema = new Schema({
  artistId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Please provide a title'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
  },
  stock: {
    type: Number,
    required: [true, 'Please provide the stock'],
  },
  images: {
    type: [String],
    required: [true, 'Please provide at least one image'],
  },
  tags: {
    type: [String],
  },
  status: {
    type: String,
    enum: ['active', 'sold', 'hidden'],
    default: 'active',
  },
}, { timestamps: true });

export default mongoose.models.Artwork || mongoose.model<IArtwork>('Artwork', ArtworkSchema);
