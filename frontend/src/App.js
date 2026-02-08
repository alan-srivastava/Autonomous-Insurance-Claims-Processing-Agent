import React, { useState } from 'react';
import ClaimUploader from './components/ClaimUploader';
import ClaimResult from './components/ClaimResult';

function App() {
  const [claimResult, setClaimResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleClaimProcessed = (result) => {
    setClaimResult(result);
    setError(null);
  };

  const handleError = (err) => {
    setError(err);
    setClaimResult(null);
  };

  const handleLoading = (isLoading) => {
    setLoading(isLoading);
  };

  const handleReset = () => {
    setClaimResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Autonomous Insurance Claims Processing Agent
          </h1>
          <p className="text-gray-600">
            Upload your FNOL (First Notice of Loss) PDF to process and route your claim
          </p>
        </header>

        <ClaimUploader
          onClaimProcessed={handleClaimProcessed}
          onError={handleError}
          onLoading={handleLoading}
          loading={loading}
        />

        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-red-500 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-red-700 font-medium">Error: {error}</p>
            </div>
          </div>
        )}

        {claimResult && (
          <div className="mt-6">
            <ClaimResult result={claimResult} onReset={handleReset} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

