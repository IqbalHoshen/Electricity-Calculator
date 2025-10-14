// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

const firebaseConfig = {
  apiKey: "AIzaSyBPTX8AlN-QfLC1Ego9_K95MzivVTJFMFk",
  authDomain: "home-billing-project.firebaseapp.com",
  projectId: "home-billing-project",
  storageBucket: "home-billing-project.firebasestorage.app",
  messagingSenderId: "794226021135",
  appId: "1:794226021135:web:6835cfd1a01b9824d3e47a",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
