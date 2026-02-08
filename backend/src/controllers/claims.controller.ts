import { Request, Response } from 'express';
import { extractDataFromPDF } from '../services/pdfExtraction.service';
import {
  determineClaimRoute,
  getMissingMandatoryFields,
} from '../services/claimRouting.service';
import { ProcessClaimResponse } from '../types/Claim.types';

/**
 * POST /api/claims/process
 * Processes an uploaded FNOL PDF and returns routing recommendation
 */
export async function processClaim(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded. Please upload a PDF file.',
      });
    }

    // Extract data from PDF (mock implementation)
    const extractedFields = await extractDataFromPDF(req.file);

    // Get missing mandatory fields
    const missingFields = getMissingMandatoryFields(extractedFields);

    // Determine routing
    const routingResult = determineClaimRoute(extractedFields);

    // Prepare response
    const response: ProcessClaimResponse = {
      extractedFields,
      missingFields,
      recommendedRoute: routingResult.recommendedRoute,
      reasoning: routingResult.reasoning,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Error processing claim:', error);
    res.status(500).json({
      error: 'Internal server error while processing claim',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

