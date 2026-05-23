import { create } from 'zustand';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged 
} from 'firebase/auth';
import { auth, db } from '../config/firebase';
import { doc, setDoc } from 'firebase/firestore';

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,
  error: null,

  signup: async (email, password, displayName) => {
    try {
      set({ error: null });
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      
      // Save user data to Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email,
        displayName,
        createdAt: new Date(),
        program: null,
        universityYear: null,
      });

      set({ user });
      return user;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  login: async (email, password) => {
    try {
      set({ error: null });
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      set({ user });
      return user;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  logout: async () => {
    try {
      await signOut(auth);
      set({ user: null, error: null });
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  initializeAuth: () => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      set({ user, loading: false });
    });
    return unsubscribe;
  },
}));