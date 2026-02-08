// TypeScript interface for Claim data (used in services/controllers)
export interface ClaimData {
  // Policy Info
  policyNumber?: string | null;
  policyholderName?: string | null;
  effectiveDates?: {
    start?: Date | string | null;
    end?: Date | string | null;
  };

  // Incident Info
  dateOfLoss?: Date | string | null;
  timeOfLoss?: string | null;
  location?: {
    address?: string | null;
    city?: string | null;
    state?: string | null;
    zipCode?: string | null;
  };
  description?: string | null;

  // Involved Parties
  claimantName?: string | null;
  thirdPartyName?: string | null;
  contactDetails?: {
    phone?: string | null;
    email?: string | null;
  };

  // Asset Details
  assetType?: string | null;
  assetId?: string | null;
  estimatedDamageAmount?: number | null;

  // Meta Data
  claimType?: string[] | null;
  attachments?: string[] | null;
}

export interface ClaimRouteResult {
  recommendedRoute: 'Fast-track' | 'Manual Review' | 'Investigation Flag' | 'Specialist Queue';
  reasoning: string;
}

export interface ProcessClaimResponse {
  extractedFields: ClaimData;
  missingFields: string[];
  recommendedRoute: 'Fast-track' | 'Manual Review' | 'Investigation Flag' | 'Specialist Queue';
  reasoning: string;
}

