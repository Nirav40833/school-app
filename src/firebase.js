// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    //firebase Link 
    apiKey: "AIzaSyBhVns3b5oOe2oqGcW12r6z6OLo4Z0n5rc",
    authDomain: "iconixai.firebaseapp.com",
    projectId: "iconixai",
    storageBucket: "iconixai.firebasestorage.app",
    messagingSenderId: "312766402472",
    appId: "1:312766402472:web:7458a28c8b0e3008a5179d"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();