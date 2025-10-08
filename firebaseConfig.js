
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAdkKw8Dma2SaUrzWEdKeQvfhctzVnLnpk",
  authDomain: "shopez-5ff40.firebaseapp.com",
  projectId: "shopez-5ff40",
  storageBucket: "shopez-5ff40.firebasestorage.app",
  messagingSenderId: "937304336551",
  appId: "1:937304336551:web:9e3a39e92291635b5b9382",
  measurementId: "G-8T96J7TQ0N"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
