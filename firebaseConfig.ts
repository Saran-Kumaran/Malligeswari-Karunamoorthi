
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyD5qLNUIee0-49HCeCRITdYs5Zb-xoToy8",
  authDomain: "malligeswarikarunamoorth-e35ea.firebaseapp.com",
  projectId: "malligeswarikarunamoorth-e35ea",
  storageBucket: "malligeswarikarunamoorth-e35ea.firebasestorage.app",
  messagingSenderId: "146700979264",
  appId: "1:146700979264:web:790eb9fa8330c61efe23a5",
  measurementId: "G-RTM925VX88"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export { analytics };
