import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyBZR2idLcLjB5Yr4QYHNC-Fw26HVSts544",
  authDomain: "loordemarveinteveintiseis.firebaseapp.com",
  projectId: "loordemarveinteveintiseis",
  storageBucket: "loordemarveinteveintiseis.firebasestorage.app",
  messagingSenderId: "4520915168",
  appId: "1:4520915168:web:31a2e11906a62818252085",
  measurementId: "G-K2SZ8M5CCXD",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
