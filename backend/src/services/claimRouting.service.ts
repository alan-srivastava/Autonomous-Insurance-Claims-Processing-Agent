import { ClaimData, ClaimRouteResult } from '../types/Claim.types';

/**
 * Determines the claim routing based on business logic rules
 * Priority: Investigation Flag > Manual Review > Specialist Queue > Fast-track
 */
export function determineClaimRoute(claimData: ClaimData): ClaimRouteResult {
  const missingFields: string[] = [];

  // Check mandatory fields
  if (!claimData.policyNumber || claimData.policyNumber.trim() === '') {
    missingFields.push('policyNumber');
  }
  if (!claimData.policyholderName || claimData.policyholderName.trim() === '') {
    missingFields.push('policyholderName');
  }
  if (!claimData.dateOfLoss) {
    missingFields.push('dateOfLoss');
  }

  // Rule 1: Investigation Flag (Highest Priority)
  const suspiciousKeywords = ['fraud', 'inconsistent', 'staged'];
  const description = (claimData.description || '').toLowerCase();
  const hasSuspiciousKeywords = suspiciousKeywords.some((keyword) =>
    description.includes(keyword)
  );

  if (hasSuspiciousKeywords) {
    return {
      recommendedRoute: 'Investigation Flag',
      reasoning: `Description contains suspicious keywords: ${suspiciousKeywords.filter((k) => description.includes(k)).join(', ')}`,
    };
  }

  // Rule 2: Manual Review (Second Priority)
  if (missingFields.length > 0) {
    return {
      recommendedRoute: 'Manual Review',
      reasoning: `Missing mandatory fields: ${missingFields.join(', ')}`,
    };
  }

  // Rule 3: Specialist Queue (Third Priority)
  const claimTypes = claimData.claimType || [];
  const hasInjury = claimTypes.some(
    (type) => type.toLowerCase().includes('injury')
  );

  if (hasInjury) {
    return {
      recommendedRoute: 'Specialist Queue',
      reasoning: `Claim type includes "Injury": ${claimTypes.filter((t) => t.toLowerCase().includes('injury')).join(', ')}`,
    };
  }

  // Rule 4: Fast-track (Default/Lowest Priority)
  const estimatedDamage = claimData.estimatedDamageAmount || 0;
  if (estimatedDamage < 25000) {
    return {
      recommendedRoute: 'Fast-track',
      reasoning: `Estimated damage ($${estimatedDamage.toLocaleString()}) is under $25,000`,
    };
  }

  // If damage is >= $25,000 but no other flags, route to Manual Review
  return {
    recommendedRoute: 'Manual Review',
    reasoning: `Estimated damage ($${estimatedDamage.toLocaleString()}) is $25,000 or higher and requires manual review`,
  };
}

/**
 * Validates claim data and returns missing mandatory fields
 */
export function getMissingMandatoryFields(claimData: ClaimData): string[] {
  const missing: string[] = [];

  if (!claimData.policyNumber || claimData.policyNumber.trim() === '') {
    missing.push('policyNumber');
  }
  if (!claimData.policyholderName || claimData.policyholderName.trim() === '') {
    missing.push('policyholderName');
  }
  if (!claimData.dateOfLoss) {
    missing.push('dateOfLoss');
  }

  return missing;
}

