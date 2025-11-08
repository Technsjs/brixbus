// Firebase Configuration
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyD8M6rmqoTHeuYSG5uIM0xmRaW3AMmKZYA",
  authDomain: "briconnix.firebaseapp.com",
  projectId: "briconnix",
  storageBucket: "briconnix.firebasestorage.app",
  messagingSenderId: "296196644017",
  appId: "1:296196644017:ios:e0788fb33ce577113fd690"
};

// Initialize Firebase (avoid multiple initializations)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);
const storage = getStorage(app);

export { app, db, storage };

