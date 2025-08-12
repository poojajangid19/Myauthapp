// app/firebaseConfig.ts or firebaseConfig.ts
import { getApp, getApps, initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyCR9xrUqn1m-iQM9Nvis1WevHqS4q45jGI",
  authDomain: "calm-61a10.firebaseapp.com",
  projectId: "calm-61a10",
  storageBucket: "calm-61a10.firebasestorage.app",
  messagingSenderId: "143903389655",
  appId: "1:143903389655:web:332666986357e480763d92",
  measurementId: "G-TP83YF9T96"
};

export const firebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
