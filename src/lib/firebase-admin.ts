import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

function normalizePrivateKey(value?: string) {
  return value?.replace(/\\n/g, '\n');
}

function getFirebaseConfig() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = normalizePrivateKey(process.env.FIREBASE_PRIVATE_KEY);

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error('Missing Firebase Admin credentials in environment variables.');
  }

  return { projectId, clientEmail, privateKey };
}

export function getFirebaseAdminDb() {
  if (!getApps().length) {
    const config = getFirebaseConfig();
    initializeApp({
      credential: cert(config),
    });
  }

  return getFirestore();
}
