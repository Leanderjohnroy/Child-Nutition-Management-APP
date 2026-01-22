// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCeUMnS50ufA0ylSy1i8vTqvtYhwc4Lels",
  authDomain: "diet-app-8b0db.firebaseapp.com",
  projectId: "diet-app-8b0db",
  storageBucket: "diet-app-8b0db.firebasestorage.app",
  messagingSenderId: "350175381498",
  appId: "1:350175381498:web:498a17c117bbc07a930643",
  measurementId: "G-Q7R1HY8KTY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth,provider}