# EDULOG Mobile (Expo React Native)

## Setup
1. `npm install -g expo-cli` (if needed)
2. `npm install`
3. Put your Firebase web config in `src/api/firebase.ts`.
4. Set backend base URL in the same file (`API_BASE`).
5. Android: put `google-services.json` under `mobile/` (as per `app.json`).

## Roles & Navigation
- Login with Firebase Email/Password.
- Role-based shell: teacher or student home with tabs.
- Teacher: create class, push tasks, upload notes (via URL), schedule tests.
- Student: join class, personal tasks, view notes, take MCQ, see results.

## Notifications
Uses `expo-notifications`. On Android, Expo leverages FCM; on iOS, APNs.
Subscribe to class topic by using the class topic string returned from `/classes/:id/join`.
