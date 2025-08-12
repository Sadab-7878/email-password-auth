// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCY5pf5-LQtZHTUP0Yd34gh-OQlOWzMXG8",
  authDomain: "email-password-auth-7cbe5.firebaseapp.com",
  projectId: "email-password-auth-7cbe5",
  storageBucket: "email-password-auth-7cbe5.firebasestorage.app",
  messagingSenderId: "585370431559",
  appId: "1:585370431559:web:eb157e92c0a1f1a6e80162",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
