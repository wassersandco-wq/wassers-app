import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBDFqeVALHqS7HgkyQLHf0OrmgEEuQXttE",
  authDomain: "wassers-app.firebaseapp.com",
  databaseURL: "https://wassers-app-default-rtdb.firebaseio.com",
  projectId: "wassers-app",
  storageBucket: "wassers-app.firebasestorage.app",
  messagingSenderId: "75361094126",
  appId: "1:75361094126:web:f151de8abb748e07aba6ff",
  measurementId: "G-2TV4EGYW19"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
