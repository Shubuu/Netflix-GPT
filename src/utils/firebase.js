// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBAohm67KBi91Hk4ZhkD5UKnFNB4m6ko7c",
  authDomain: "netflixgpt-b79fa.firebaseapp.com",
  projectId: "netflixgpt-b79fa",
  storageBucket: "netflixgpt-b79fa.firebasestorage.app",
  messagingSenderId: "473079481187",
  appId: "1:473079481187:web:9424bc4ec53fe73bc14956",
  measurementId: "G-G5P52QNVV5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
 
export const auth = getAuth(app);