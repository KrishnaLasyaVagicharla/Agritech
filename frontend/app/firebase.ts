import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJbayVgBVaT_ZFWVAymMtjj9fka77cePg",
  authDomain: "agritech-56d53.firebaseapp.com",
  projectId: "agritech-56d53",
  storageBucket: "agritech-56d53.firebasestorage.app",
  messagingSenderId: "535775204671",
  appId: "1:535775204671:web:b3d859a7452e0a7689ef8a",
  measurementId: "G-3ZSXJXLWTZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, analytics, db, auth, storage };
