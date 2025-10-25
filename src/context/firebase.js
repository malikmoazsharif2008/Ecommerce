// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // 👈 Add this line

const firebaseConfig = {
  apiKey: "AIzaSyBcXDf4WaCZl7AIgGbb3U1jXY2K0iW2Zkg",
  authDomain: "e-commerce-c3404.firebaseapp.com",
  projectId: "e-commerce-c3404",
  storageBucket: "e-commerce-c3404.appspot.com",
  messagingSenderId: "348499212215",
  appId: "1:348499212215:web:87ea6bd7a7672e9ca2da32",
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 💾 Firestore database
const db = getFirestore(app);

// 🔐 Firebase Authentication
const auth = getAuth(app);

// ✅ Export both
export { db, auth };
