import admin from 'firebase-admin';
let initialized = false;

export function initFirebaseAdmin() {
  if (initialized) return admin;
  // Uses GOOGLE_APPLICATION_CREDENTIALS env var
  admin.initializeApp({
    credential: admin.credential.applicationDefault()
  });
  initialized = true;
  return admin;
}

export function getAdmin() {
  if (!initialized) throw new Error('Firebase not initialized');
  return admin;
}
