import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD-yADys66UL-SBRoY4bNkpVEXOiosOjCQ",
  authDomain: "clothingwebapp-62ec3.firebaseapp.com",
  projectId: "clothingwebapp-62ec3",
  storageBucket: "clothingwebapp-62ec3.firebasestorage.app",
  messagingSenderId: "1062738331578",
  appId: "1:1062738331578:web:84f43f32cc3d261c527f83",
  measurementId: "G-15574VD6TQ",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.addEventListener("DOMContentLoaded", () => {
 
});


