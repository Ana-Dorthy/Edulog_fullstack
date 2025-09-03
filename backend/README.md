# EDULOG Backend (Node.js + MongoDB + Firebase Admin)

## Setup
1. Create a Firebase project and download a Service Account JSON. Save it as `backend/serviceAccount.json` (or anywhere and point `GOOGLE_APPLICATION_CREDENTIALS` to it).
2. Copy `.env.sample` to `.env` and fill values.
3. `npm install`
4. Start MongoDB locally or point `MONGO_URI` to your cluster.
5. `npm run dev`

## Auth Flow
- Client uses **Firebase Auth** to sign in.
- After sign-in, client calls `/auth/upsert` with UID + role to store role and set custom claims.
- All protected routes require `Authorization: Bearer <Firebase ID Token>` header.

## Features
- Classes: create (teacher), join (student), roster.
- Tasks: teacher -> class/student; student -> personal.
- Notes: store metadata for files uploaded to Firebase Storage from client.
- Tests: teacher schedules MCQs; student submits; auto-scoring; results endpoints.
- Weekly reminders via FCM topics.
