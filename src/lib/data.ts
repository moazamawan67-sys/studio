'use server';

import type { Comment, PhotoWithComments } from './types';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase/server-init'; // Use server-init
import { headers } from 'next/headers';

async function getFirestoreInstance() {
  const { firestore } = initializeFirebase();
  return firestore;
}
