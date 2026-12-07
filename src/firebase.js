import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBw5XO3bvAeQ5dBxsvw6n6jSvhFAzLwTqk",
  authDomain: "notes-app-faa03.firebaseapp.com",
  databaseURL: "https://notes-app-faa03-default-rtdb.firebaseio.com",
  projectId: "notes-app-faa03",
  storageBucket: "notes-app-faa03.firebasestorage.app",
  messagingSenderId: "643169281002",
  appId: "1:643169281002:web:505bd889db44c2e3138893",
  measurementId: "G-K9QFJRNETY",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
