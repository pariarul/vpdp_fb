import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBxC0SnkBlJI2cIZR8LHqMt1TqnFV-yuNk",
  authDomain: "vpdp-7ca46.firebaseapp.com",
  databaseURL: "https://vpdp-7ca46-default-rtdb.firebaseio.com",
  projectId: "vpdp-7ca46",
  storageBucket: "vpdp-7ca46.firebasestorage.app",
  messagingSenderId: "791494409205",
  appId: "1:791494409205:web:5257e023615feab15c7ebc"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);