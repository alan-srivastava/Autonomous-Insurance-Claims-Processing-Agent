import { ClaimData } from '../types/Claim.types';

/**
 * Mock/Placeholder function to extract data from PDF
 * In production, this would use OCR libraries like pdf-parse, pdf.js, or Tesseract.js
 */
export async function extractDataFromPDF(file: Express.Multer.File): Promise<ClaimData> {
  // Simulate async processing delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Return mock data matching the schema
  // In a real implementation, this would parse the PDF and extract actual data
  const mockData: ClaimData = {
    // Policy Info
    policyNumber: 'POL-2024-001234',
    policyholderName: 'John Doe',
    effectiveDates: {
      start: new Date('2024-01-01'),
      end: new Date('2024-12-31'),
    },

    // Incident Info
    dateOfLoss: new Date('2024-11-15'),
    timeOfLoss: '14:30',
    location: {
      address: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
    },
    description: 'Vehicle collision at intersection. Minor damage to front bumper.',

    // Involved Parties
    claimantName: 'John Doe',
    thirdPartyName: 'Jane Smith',
    contactDetails: {
      phone: '555-123-4567',
      email: 'john.doe@email.com',
    },

    // Asset Details
    assetType: 'Vehicle',
    assetId: 'VIN-1234567890ABCDEF',
    estimatedDamageAmount: 15000,

    // Meta Data
    claimType: ['Property Damage'],
    attachments: [file.originalname],
  };

  return mockData;
}

