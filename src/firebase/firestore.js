import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCjmufKzm7p2-_xJVz9uFKe1VeOmGOAu7g",
  authDomain: "e-commerce-ff5b0.firebaseapp.com",
  projectId: "e-commerce-ff5b0",
  storageBucket: "e-commerce-ff5b0.firebasestorage.app",
  messagingSenderId: "365417879765",
  appId: "1:365417879765:web:ba51f5b33372f909e9aa5c",
  measurementId: "G-T9YSFJDWYW"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);