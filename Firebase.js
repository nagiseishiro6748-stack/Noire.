// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBph3P_OjpdDhQYDsFRPkx4S5-D439j3Yk",
  authDomain: "noire-9ca7d.firebaseapp.com",
  projectId: "noire-9ca7d",
  storageBucket: "noire-9ca7d.firebasestorage.app",
  messagingSenderId: "833591914633",
  appId: "1:833591914633:web:0ea78ffb3c27d582aed658",
  measurementId: "G-7SBT2Y5660"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
