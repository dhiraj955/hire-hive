// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA6GaHS5ZsyFuHvJzkmdB5-9hIYvIWYzcE",
  authDomain: "online-job-portal-5f235.firebaseapp.com",
  projectId: "online-job-portal-5f235",
  storageBucket: "online-job-portal-5f235.firebasestorage.app",
  messagingSenderId: "157363980830",
  appId: "1:157363980830:web:0343f360936df5f49f3c0f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};

