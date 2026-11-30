// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDsjSRhjCVTYW78BQrrcIwkxGalM-5jAOc",
    authDomain: "web-visit-tracker-cd71d.firebaseapp.com",
    projectId: "web-visit-tracker-cd71d",
    storageBucket: "web-visit-tracker-cd71d.firebasestorage.app",
    messagingSenderId: "425907247251",
    appId: "1:425907247251:web:9fa2be824bb4c9441a1566",
    measurementId: "G-0TGMKLR6BC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);