import mongoose, { Schema, Document } from 'mongoose';

// TypeScript interface for Claim
export interface IClaim extends Document {
  // Policy Info
  policyNumber: string;
  policyholderName: string;
  effectiveDates?: {
    start?: Date;
    end?: Date;
  };

  // Incident Info
  dateOfLoss: Date;
  timeOfLoss?: string;
  location?: {
    address?: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
  description?: string;

  // Involved Parties
  claimantName?: string;
  thirdPartyName?: string;
  contactDetails?: {
    phone?: string;
    email?: string;
  };

  // Asset Details
  assetType?: string;
  assetId?: string; // VIN/Plate
  estimatedDamageAmount?: number;

  // Meta Data
  claimType?: string[]; // e.g., ["Injury", "Property Damage"]
  attachments?: string[];
}

// Mongoose Schema
const ClaimSchema: Schema = new Schema(
  {
    policyNumber: {
      type: String,
      required: true,
      index: true,
    },
    policyholderName: {
      type: String,
      required: true,
    },
    effectiveDates: {
      start: Date,
      end: Date,
    },
    dateOfLoss: {
      type: Date,
      required: true,
    },
    timeOfLoss: String,
    location: {
      address: String,
      city: String,
      state: String,
      zipCode: String,
    },
    description: String,
    claimantName: String,
    thirdPartyName: String,
    contactDetails: {
      phone: String,
      email: String,
    },
    assetType: String,
    assetId: String,
    estimatedDamageAmount: Number,
    claimType: [String],
    attachments: [String],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IClaim>('Claim', ClaimSchema);

