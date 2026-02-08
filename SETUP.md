# Quick Setup Guide

## Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file** in the `backend` directory:
   ```env
   MONGODB_URI=mongodb+srv://alankrit3617_db_user:zL8OVou4sbrwJZvb@cluster0.hkhqut9.mongodb.net/insurance_claims
   PORT=5000
   NODE_ENV=development
   ```

4. **Ensure uploads directory exists:**
   ```bash
   mkdir uploads
   ```
   (Already created, but verify it exists)

5. **Start the backend server:**
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

## Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Optional: Create `.env` file** in the `frontend` directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000
   ```
   (Defaults to localhost:5000 if not set)

4. **Start the frontend development server:**
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000`

## Testing the Application

1. Open `http://localhost:3000` in your browser
2. Upload a PDF file (any PDF will work - the extraction is currently mocked)
3. View the processing results and routing recommendation

## API Testing with cURL

You can also test the API directly:

```bash
curl -X POST http://localhost:5000/api/claims/process \
  -F "pdf=@/path/to/your/file.pdf" \
  -H "Content-Type: multipart/form-data"
```

## Troubleshooting

### Backend Issues

- **MongoDB Connection Error**: Verify your MongoDB URI in the `.env` file
- **Port Already in Use**: Change the PORT in `.env` or stop the process using port 5000
- **Upload Directory Error**: Ensure the `uploads/` directory exists in the backend folder

### Frontend Issues

- **Cannot Connect to API**: Verify the backend is running and check `REACT_APP_API_URL` in `.env`
- **Build Errors**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

