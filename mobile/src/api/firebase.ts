// src/api/firebase.ts (or src/config/firebase.ts)
import { initializeApp } from 'firebase/app';
import { 
  initializeAuth,
  getReactNativePersistence,
  onAuthStateChanged, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  User 
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getMessaging } from 'firebase/messaging';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Your Firebase web config
const firebaseConfig = {
  apiKey: "AIzaSyDy5IFTpw7HDDjR8Yo4RW7sY9RpxXGxJSs",
  authDomain: "edulog-f651b.firebaseapp.com",
  projectId: "edulog-f651b",
  storageBucket: "edulog-f651b.firebasestorage.app",
  messagingSenderId: "903440151059",
  appId: "1:903440151059:web:1699f66c712fd0c6d285e6",
  measurementId: "G-WPWFKZZK78"
};

// API Base URL - Update based on your setup
export const API_BASE = 'http://10.0.2.2:4000'; 
// For Android emulator, use: 'http://10.0.2.2:4000'
// For iOS simulator, use: 'http://localhost:4000'
// For physical device, use your computer's IP: 'http://192.168.1.xxx:4000'

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence - Conditional initialization
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
  });
} catch (error) {
  // If auth is already initialized, get the existing instance
  if (error.code === 'auth/already-initialized') {
    const { getAuth } = require('firebase/auth');
    auth = getAuth(app);
  } else {
    throw error;
  }
}

export { auth };

// Initialize Firebase services
export const db = getFirestore(app);
export const storage = getStorage(app);

// Auth state change listener
export const onAuthChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// LOGIN FUNCTION - This was missing!
export const login = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    console.error('Login error:', error);
    throw error;
  }
};

// SIGN UP FUNCTION - Create new users
export const signUp = async (email: string, password: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    console.error('Sign up error:', error);
    throw error;
  }
};

// LOGOUT FUNCTION
export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error: any) {
    console.error('Logout error:', error);
    throw error;
  }
};
export function register(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}
// GET CURRENT USER FUNCTION
export const getCurrentUser = () => {
  return auth.currentUser;
};

// API CLIENT - This was missing!
export const api = {
  get: async (endpoint: string, config?: { params?: any }) => {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Not authenticated');
      
      const token = await user.getIdToken();
      let url = `${API_BASE}${endpoint}`;
      
      // Add query parameters if provided
      if (config?.params) {
        const searchParams = new URLSearchParams(config.params);
        url += `?${searchParams.toString()}`;
      }
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return { data };
    } catch (error) {
      console.error('API GET error:', error);
      throw error;
    }
  },

  post: async (endpoint: string, body?: any) => {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Not authenticated');
      
      const token = await user.getIdToken();
      
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: body ? JSON.stringify(body) : undefined,
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return { data };
    } catch (error) {
      console.error('API POST error:', error);
      throw error;
    }
  },

  patch: async (endpoint: string, body?: any) => {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Not authenticated');
      
      const token = await user.getIdToken();
      
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: body ? JSON.stringify(body) : undefined,
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return { data };
    } catch (error) {
      console.error('API PATCH error:', error);
      throw error;
    }
  },

  delete: async (endpoint: string) => {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Not authenticated');
      
      const token = await user.getIdToken();
      
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return { data };
    } catch (error) {
      console.error('API DELETE error:', error);
      throw error;
    }
  },
};

// Initialize messaging (for push notifications)
let messaging;
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  messaging = getMessaging(app);
}

export { messaging };
export default app;