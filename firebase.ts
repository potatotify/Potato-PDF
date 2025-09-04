
import { getApp,getApps, initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCTBrItOq8HdjZ4BSbeW61W2Ikc-RszoMI",
  authDomain: "potato-pdf.firebaseapp.com",
  projectId: "potato-pdf",
  storageBucket: "potato-pdf.firebasestorage.app",
  messagingSenderId: "648773781504",
  appId: "1:648773781504:web:257415f805456f053cf0e5",
  measurementId: "G-W2228WZLZ4"
};

// Initialize Firebase
const app = getApps().length===0 ? initializeApp(firebaseConfig) : getApp();
const db=getFirestore(app);


export {db};