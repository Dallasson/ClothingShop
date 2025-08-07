import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getDatabase,
  set,
  ref,
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
import {
  getAuth,
  sendPasswordResetEmail,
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
const db = getDatabase(app);

let registerSpinner;

document.addEventListener("DOMContentLoaded", () => {
  const loginForgotPassword = document.getElementById("login-forgot-password");
  const loginNoAccount = document.getElementById("login-no-account");
  const loginBtn = document.getElementById("login-btn");
  const registerBtn = document.getElementById("register-btn");
  const recoverBtn = document.getElementById("recover-btn");

  if(recoverBtn){
    recoverBtn.addEventListener("click",() => {
      recoverAccount();
    });
  }

  if (registerBtn) {
    registerBtn.addEventListener("click", () => {
      registerUser();
    });
  }

  if (loginForgotPassword) {
    loginForgotPassword.addEventListener("click", () => {
      window.location = "password.html";
    });
  }

  if (loginNoAccount) {
    loginNoAccount.addEventListener("click", () => {
      window.location = "register.html";
    });
  }

  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      loginUser();
    });
  }


  if(window.location.pathname.includes("login.html")){
    if(localStorage.getItem("email") != "" && localStorage.getItem("password") != ""){
      document.getElementById("email-input").value = localStorage.getItem("email");
      document.getElementById("password-input").value = localStorage.getItem("password");
    }
  }

});

function loginUser() {


  const emailInput = document.getElementById("email-input");
  const passwordInput = document.getElementById("password-input");
  const loginSpinner = document.getElementById("login-spinner");

  if (emailInput.value === "") {
    alert("Email is empty..");
    return;
  }

  if (passwordInput.value === "") {
    alert("Password is empty..");
    return;
  }

  if (passwordInput.length < 6) {
    alert("Password length is smaller than 6..");
    return;
  }

  loginSpinner.style.display = "block";

  signInWithEmailAndPassword(auth, emailInput.value, passwordInput.value)
    .then((user) => {
      loginSpinner.style.display = "none";
      saveValues(emailInput.value,passwordInput.value);
      window.location = "home.html";
    })
    .catch((error) => {
      console.log("Failed to login user..");
      loginSpinner.style.display = "none";
    });
}

function registerUser() {
  registerSpinner = document.getElementById("register-spinner");
  const registerNameInput = document.getElementById("register-name-input");
  const registerPhoneInput = document.getElementById("register-phone-input");
  const registerEmailInput = document.getElementById("register-email-input");
  const registerLocationInput = document.getElementById(
    "register-location-input"
  );
  const registerPasswordInput = document.getElementById(
    "register-password-input"
  );

  if (registerNameInput.value === "") {
    alert("Full Name should not be empty..");
    return;
  }

  if (registerPhoneInput.value === "") {
    alert("Phone Number should not be empty..");
    return;
  }

  if (registerEmailInput.value === "") {
    alert("Email should not be empty..");
    return;
  }

  if (registerLocationInput.value === "") {
    alert("Location should not be empty..");
    return;
  }

  if (registerPasswordInput.value === "") {
    alert("Password should not be empty..");
    return;
  }

  if (registerPasswordInput.value.length < 6) {
    alert("Password should not be less than 6..");
    return;
  }

  registerSpinner.style.display = "block";

  createUserWithEmailAndPassword(
    auth,
    registerEmailInput.value,
    registerPasswordInput.value
  )
    .then((userCredential) => {
      if (userCredential) {
        const user = userCredential.user;
        const uid = user.uid;

        uploadUserInfo(
          registerNameInput.value,
          registerPhoneInput.value,
          registerEmailInput.value,
          registerLocationInput.value,
          uid
        );
      }
    })
    .catch((error) => {
      console.log("Failed to create user account.." + error);
      registerSpinner.style.display = "none";
    });
}

function uploadUserInfo(fullName, phone, email, location, uid) {
  const userAccountRef = ref(db, "Users/" + uid);
  set(userAccountRef, {
    fullName: fullName,
    phone: phone,
    email: email,
    location: location,
    userUid: uid,
  })
    .then((response) => {
      alert("User Account has been successfully created..");
      registerSpinner.style.display = "none";
    })
    .catch((error) => {
      console.log("Failed to upload user info..");
      registerSpinner.style.display = "none";
    });
}

function recoverAccount(){
  const recoverEmailInput = document.getElementById("recover-email-input");

  if(recoverEmailInput.value === ""){
     alert("Recovery Email should not be empty");
     return;
  }

  sendPasswordResetEmail(auth,recoverEmailInput.value)
      .then((resposne) => {

        alert("Recovery email has been sent. Please check your inbox..");
      })
      .catch((error) => {

        console.log("Failed to send email recovery");

      });

}

function saveValues(email,password){
    localStorage.setItem("email",email);
    localStorage.setItem("password",password);
}

