'use client';

import { useState, useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * An invisible component that listens for globally emitted 'permission-error' events.
 * It holds the error in state and throws it on re-render to be caught by Next.js's error overlay.
 */
export function FirebaseErrorListener() {
  const [error, setError] = useState<FirestorePermissionError | null>(null);

  useEffect(() => {
    const handleError = (error: FirestorePermissionError) => {
      // Set the error in state to trigger a re-render.
      setError(error);
    };

    errorEmitter.on('permission-error', handleError);

    // Unsubscribe on unmount to prevent memory leaks.
    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, []); // Empty dependency array ensures this runs only once.

  // If an error has been set in the state, throw it.
  // This happens on the re-render after the error is received.
  if (error) {
    throw error;
  }

  // This component renders nothing itself.
  return null;
}
