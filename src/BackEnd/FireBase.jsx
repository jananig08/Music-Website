// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBHmlAbdUd4y7Xtox3KYFjauTLLXhyYnNc",
  authDomain: "majorproj175.firebaseapp.com",
  projectId: "majorproj175",
  storageBucket: "majorproj175.firebasestorage.app",
  messagingSenderId: "838292924041",
  appId: "1:838292924041:web:d1c5d8559f26cdc05d0858",
  measurementId: "G-DP3223GZ36"
};

// Initialize Firebase
const firebaseApp=initializeApp(firebaseConfig);

export let __AUTH= getAuth(firebaseApp)
export let __DB= getFirestore(firebaseApp)