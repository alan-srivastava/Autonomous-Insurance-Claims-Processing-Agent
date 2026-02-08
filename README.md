# Autonomous Insurance Claims Processing Agent

<img width="1920" height="1020" alt="Screenshot 2026-02-08 203330" src="https://github.com/user-attachments/assets/83f21724-21a9-4756-83b3-dd6db41165ca" />

A MERN stack application for processing First Notice of Loss (FNOL) PDF documents,
extracting claim data, and automatically routing claims based on business rules.

## Features

- **PDF Upload**: Upload FNOL PDF documents through a modern web interface
- **Data Extraction**: Extract claim information from PDFs (currently using mock data)
- **Smart Routing**: Automatically route claims based on business logic:
  - **Fast-track**: Claims with damage < $25,000
  - **Manual Review**: Claims with missing mandatory fields
  - **Investigation Flag**: Claims with suspicious keywords
  - **Specialist Queue**: Claims involving injuries
- **Clean UI**: Modern, responsive interface built with React and Tailwind CSS

## Project Structure

```
Full-Stack/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Express middleware
│   │   ├── types/           # TypeScript types
│   │   └── server.ts        # Express server entry point
│   ├── uploads/             # Uploaded PDF files
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB instance)

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.example` file in the backend directory:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.hkhqut9.mongodb.net/insurance_claims
PORT=5000
NODE_ENV=development
```

4. Create the uploads directory:
```bash
mkdir uploads
```

5. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional, defaults to localhost:5000):
```env
REACT_APP_API_URL=http://localhost:5000
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### POST `/api/claims/process`

Processes an uploaded FNOL PDF file and returns routing recommendation.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: Form data with `pdf` field containing the PDF file

**Response:**
```json
{
  "extractedFields": {
    "policyNumber": "POL-2024-001234",
    "policyholderName": "John Doe",
    "dateOfLoss": "2024-11-15",
    "estimatedDamageAmount": 15000,
    ...
  },
  "missingFields": [],
  "recommendedRoute": "Fast-track",
  "reasoning": "Estimated damage ($15,000) is under $25,000"
}
```

## Business Logic Rules

The routing system applies the following rules in priority order:

1. **Investigation Flag** (Highest Priority)
   - Triggered when description contains: "fraud", "inconsistent", or "staged"

2. **Manual Review**
   - Triggered when mandatory fields are missing:
     - Policy Number
     - Policyholder Name
     - Date of Loss

3. **Specialist Queue**
   - Triggered when claim type includes "Injury"

4. **Fast-track** (Default)
   - Triggered when estimated damage < $25,000

## Claim Data Schema

The application extracts and validates the following fields:

### Mandatory Fields
- Policy Number
- Policyholder Name
- Date of Loss

### Optional Fields
- Effective Dates (start/end)
- Time of Loss
- Location (address, city, state, zipCode)
- Description
- Claimant Name
- Third Party Name
- Contact Details (phone, email)
- Asset Type
- Asset ID (VIN/Plate)
- Estimated Damage Amount
- Claim Type
- Attachments

## Development Notes

- **PDF Extraction**: Currently uses a mock extraction function. In production, integrate with OCR libraries like `pdf-parse`, `pdf.js`, or Tesseract.js
- **File Storage**: Uploaded files are stored in `backend/uploads/` directory
- **Database**: Uses MongoDB with Mongoose ODM
- **TypeScript**: Backend is written in TypeScript for type safety

## Future Enhancements

- Implement actual PDF parsing and OCR
- Add authentication and authorization
- Implement claim history and tracking
- Add email notifications
- Create admin dashboard for claim management
- Add file validation and virus scanning
- Implement rate limiting and security enhancements

## License

ISC

