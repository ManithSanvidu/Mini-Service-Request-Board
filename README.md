# GlobalTNA Mini Service Request Board

## Tech Stack

- Next.js
- Express.js
- MongoDB
- Mongoose
- Tailwind CSS

## Setup Instructions

### Backend

cd backend
npm install
npm run dev

### Frontend

cd frontend
npm install
npm run dev

## Environment Variables

Backend:

PORT=5000
MONGO_URI=mongodb+srv://manith:test123@cluster1.0iri5ej.mongodb.net/?appName=Cluster1

Frontend:

NEXT_PUBLIC_API_URL=http://localhost:5000/api

## API Endpoints

GET /api/jobs
GET /api/jobs/:id
POST /api/jobs
PATCH /api/jobs/:id
DELETE /api/jobs/:id
