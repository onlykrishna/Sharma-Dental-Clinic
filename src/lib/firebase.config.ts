// THIS IS A PLACEHOLDER FOR FIREBASE INITIALIZATION
// YOU WILL NEED TO REPLACE THESE WITH YOUR ACTUAL FIREBASE PROJECT KEYS
// FROM THE FIREBASE CONSOLE: Project Settings -> General -> Your apps

import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "sharma-dental-clinic.firebaseapp.com",
  projectId: "sharma-dental-clinic",
  storageBucket: "sharma-dental-clinic.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
