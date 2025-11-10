'use client';

import { initializeFirebase as initializeFirebaseServer } from './server-init';
import type { FirebaseApp } from 'firebase/app';

// This function is safe to call on the client. It will either get the existing
// app or initialize a new one.
export function initializeFirebase(): ReturnType<typeof initializeFirebaseServer> {
    return initializeFirebaseServer();
}

export function getSdks(firebaseApp: FirebaseApp) {
  return initializeFirebaseServer().firestore.client.getSdks(firebaseApp);
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
