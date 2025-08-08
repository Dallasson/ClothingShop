import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getDatabase,
  set,
  ref,
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
import {
  getAuth,
  onAuthStateChanged,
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
const db = getDatabase(app);

const banners = [
  "../images/banner.webp",
  "../images/banner1.webp",
  "../images/banner2.webp",
  "../images/banner3.webp",
];

document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("login-btn");
  const registerBtn = document.getElementById("register-btn");
  const bannerImg = document.getElementById("banner-img");
  const dotDivs = document.querySelectorAll(".dot-div");

  onAuthStateChanged(auth, (user) => {
    if (user) {
      // User is signed in, redirect to home
      window.location.href = "home.html";
    } else {
      // User is not signed in, stay on login/register page
      console.log("No user signed in");
    }
  });

  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      window.location = "login.html";
    });
  }

  if (registerBtn) {
    registerBtn.addEventListener("click", () => {
      window.location = "register.html";
    });
  }

  dotDivs[0].classList.add("active");
  dotDivs[0].style.width = "15px";
  dotDivs[0].style.height = "15px";

  dotDivs.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = dot.getAttribute("data-index");
      bannerImg.src = banners[index];

      dotDivs.forEach((e) => {
        e.style.width = "12px";
        e.style.height = "12px";
        e.classList.remove("active");
      });

      dot.style.width = "15px";
      dot.style.height = "15px";
      dot.classList.add("active");
    });
  });
});
