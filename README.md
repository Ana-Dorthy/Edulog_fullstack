# EDULOG – Student Learning Tracker (Full Stack)

Tech: React Native (Expo), Node.js (Express), MongoDB, Firebase (Auth + FCM)

## What You Get
- **Mobile app** (Expo): role-based UI for **Teacher** and **Student**.
- **Backend API**: Firebase ID token auth, MongoDB models, MCQ tests, notes, tasks, weekly reminders via FCM topics.

## Quick Start

### Backend
```bash
cd backend
cp .env.sample .env
# Add GOOGLE_APPLICATION_CREDENTIALS path to Firebase serviceAccount.json
npm install
npm run dev
```

### Mobile
```bash
cd mobile
npm install
# Edit src/api/firebase.ts with your Firebase web config and API_BASE
npm start
```

## Firebase Setup Checklist
- Create project, enable **Email/Password**.
- Download **Service Account JSON** and set `GOOGLE_APPLICATION_CREDENTIALS`.
- For roles, call `POST /auth/upsert` after user creation to set `role: 'teacher'|'student'`.
- For FCM topics: subscribe device tokens on the client to `class_<CLASS_ID>` after joining.

## Color & UI
- Teacher primary: Indigo `#4F46E5`
- Student secondary: Cyan `#06B6D4`
- Dark theme backgrounds for a focused, modern look.
