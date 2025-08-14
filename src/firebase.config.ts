
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDPs1g0VQuedGfqz5lLpSE5tn1JUySPMgQ",
  authDomain: "bilmayman-60f88.firebaseapp.com",
  projectId: "bilmayman-60f88",
  storageBucket: "bilmayman-60f88.firebasestorage.app",
  messagingSenderId: "882806683426",
  appId: "1:882806683426:web:50a014ead2a878b84c977b",
  databaseUrl: "https://bilmayman-60f88-default-rtdb.firebaseio.com",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app)
export const auth = getAuth(app)