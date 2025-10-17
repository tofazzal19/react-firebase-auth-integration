// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDqyTX3iA-tqZCxbMw4yCUs8J7Bu5f0NJM",
  authDomain: "react-firebase-auth-766a3.firebaseapp.com",
  projectId: "react-firebase-auth-766a3",
  storageBucket: "react-firebase-auth-766a3.firebasestorage.app",
  messagingSenderId: "398414213537",
  appId: "1:398414213537:web:aa99e624b0718bf7bd5be0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialized Firebase Authentication and get a reference to the service 
export const auth = getAuth(app);