import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDVmL_arkIzIIzfaWRqIrm44z5EZQl4pio",
  authDomain: "studyhub-app-35b14.firebaseapp.com",
  projectId: "studyhub-app-35b14",
  storageBucket: "studyhub-app-35b14.firebasestorage.app",
  messagingSenderId: "973339986296",
  appId: "1:973339986296:web:d50becb2535546c1b6208d"
};

console.log('Firebase config:', firebaseConfig);

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;