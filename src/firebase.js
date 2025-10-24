// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBcXDf4WaCZl7AIgGbb3U1jXY2K0iW2Zkg",
  authDomain: "e-commerce-c3404.firebaseapp.com",
  projectId: "e-commerce-c3404",
  storageBucket: "e-commerce-c3404.firebasestorage.app",
  messagingSenderId: "348499212215",
  appId: "1:348499212215:web:87ea6bd7a7672e9ca2da32",
  measurementId: "G-XT3CK14JMT"
};
const app = initializeApp(firebaseConfig);

// 💾 Firestore database
export const db = getFirestore(app);

// 🖼️ Firebase storage
export const storage = getStorage(app);

// 🔐 Firebase auth
export const auth = getAuth(app);