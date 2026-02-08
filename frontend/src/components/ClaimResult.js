import React from 'react';

function ClaimResult({ result, onReset }) {
  const getRouteColor = (route) => {
    switch (route) {
      case 'Fast-track':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Manual Review':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Investigation Flag':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Specialist Queue':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  const formatCurrency = (amount) => {
    if (amount === null || amount === undefined) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      {/* Header with Route Recommendation */}
      <div className="border-b pb-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">
            Claim Processing Result
          </h2>
          <button
            onClick={onReset}
            className="text-sm text-gray-600 hover:text-gray-800 underline"
          >
            Process Another Claim
          </button>
        </div>
        <div
          className={`inline-block px-4 py-2 rounded-lg border-2 font-semibold ${getRouteColor(
            result.recommendedRoute
          )}`}
        >
          Route: {result.recommendedRoute}
        </div>
        <p className="mt-3 text-gray-700">
          <span className="font-semibold">Reasoning:</span> {result.reasoning}
        </p>
      </div>

      {/* Missing Fields Alert */}
      {result.missingFields && result.missingFields.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <svg
              className="w-5 h-5 text-yellow-600 mr-2 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <h3 className="font-semibold text-yellow-800 mb-1">
                Missing Mandatory Fields
              </h3>
              <p className="text-yellow-700 text-sm">
                {result.missingFields.join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Extracted Fields */}
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Extracted Claim Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Policy Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-700 mb-2">Policy Information</h4>
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-medium">Policy Number:</span>{' '}
                {result.extractedFields.policyNumber || 'N/A'}
              </p>
              <p>
                <span className="font-medium">Policyholder:</span>{' '}
                {result.extractedFields.policyholderName || 'N/A'}
              </p>
              {result.extractedFields.effectiveDates && (
                <p>
                  <span className="font-medium">Effective Dates:</span>{' '}
                  {result.extractedFields.effectiveDates.start
                    ? formatDate(result.extractedFields.effectiveDates.start)
                    : 'N/A'}{' '}
                  -{' '}
                  {result.extractedFields.effectiveDates.end
                    ? formatDate(result.extractedFields.effectiveDates.end)
                    : 'N/A'}
                </p>
              )}
            </div>
          </div>

          {/* Incident Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-700 mb-2">Incident Information</h4>
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-medium">Date of Loss:</span>{' '}
                {formatDate(result.extractedFields.dateOfLoss)}
              </p>
              {result.extractedFields.timeOfLoss && (
                <p>
                  <span className="font-medium">Time of Loss:</span>{' '}
                  {result.extractedFields.timeOfLoss}
                </p>
              )}
              {result.extractedFields.location?.address && (
                <p>
                  <span className="font-medium">Location:</span>{' '}
                  {result.extractedFields.location.address}
                  {result.extractedFields.location.city &&
                    `, ${result.extractedFields.location.city}`}
                  {result.extractedFields.location.state &&
                    `, ${result.extractedFields.location.state}`}
                </p>
              )}
            </div>
          </div>

          {/* Asset Details */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-700 mb-2">Asset Details</h4>
            <div className="space-y-1 text-sm">
              {result.extractedFields.assetType && (
                <p>
                  <span className="font-medium">Asset Type:</span>{' '}
                  {result.extractedFields.assetType}
                </p>
              )}
              {result.extractedFields.assetId && (
                <p>
                  <span className="font-medium">Asset ID:</span>{' '}
                  {result.extractedFields.assetId}
                </p>
              )}
              <p>
                <span className="font-medium">Estimated Damage:</span>{' '}
                <span className="font-semibold text-red-600">
                  {formatCurrency(result.extractedFields.estimatedDamageAmount)}
                </span>
              </p>
            </div>
          </div>

          {/* Involved Parties */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-700 mb-2">Involved Parties</h4>
            <div className="space-y-1 text-sm">
              {result.extractedFields.claimantName && (
                <p>
                  <span className="font-medium">Claimant:</span>{' '}
                  {result.extractedFields.claimantName}
                </p>
              )}
              {result.extractedFields.thirdPartyName && (
                <p>
                  <span className="font-medium">Third Party:</span>{' '}
                  {result.extractedFields.thirdPartyName}
                </p>
              )}
              {result.extractedFields.contactDetails?.phone && (
                <p>
                  <span className="font-medium">Phone:</span>{' '}
                  {result.extractedFields.contactDetails.phone}
                </p>
              )}
              {result.extractedFields.contactDetails?.email && (
                <p>
                  <span className="font-medium">Email:</span>{' '}
                  {result.extractedFields.contactDetails.email}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        {result.extractedFields.description && (
          <div className="mt-4 bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-700 mb-2">Description</h4>
            <p className="text-sm text-gray-700">
              {result.extractedFields.description}
            </p>
          </div>
        )}

        {/* Claim Type */}
        {result.extractedFields.claimType &&
          result.extractedFields.claimType.length > 0 && (
            <div className="mt-4 bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-700 mb-2">Claim Type</h4>
              <div className="flex flex-wrap gap-2">
                {result.extractedFields.claimType.map((type, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}

export default ClaimResult;

