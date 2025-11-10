'use client';

import { initializeApp as initializeFirebaseApp, getApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

// This function is safe to call on the client. It will either get the existing
// app or initialize a new one.
export function initializeFirebase() {
    if (!getApps().length) {
        const firebaseApp = initializeFirebaseApp(firebaseConfig);
        return getSdks(firebaseApp);
    }
    return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
