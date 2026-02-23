// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCJ-JZJP3ZftxAbDwUwQqS1Iw66c4sownQ",
  authDomain: "my-portfolio-93ac7.firebaseapp.com",
  projectId: "my-portfolio-93ac7",
  storageBucket: "my-portfolio-93ac7.firebasestorage.app",
  messagingSenderId: "514725499474",
  appId: "1:514725499474:web:e296bd62b36645cc22058b",
  measurementId: "G-6K9T9SXY82"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// THIS IS THE LINE CAUSING THE ERROR: Make sure "export" is there!
export const db = getFirestore(app);