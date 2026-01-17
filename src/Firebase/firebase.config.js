// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC4ltKgSh5C0N_XYXieznH7HIN7KjZrpks",
  authDomain: "news-auth-3d287.firebaseapp.com",
  projectId: "news-auth-3d287",
  storageBucket: "news-auth-3d287.firebasestorage.app",
  messagingSenderId: "435897047534",
  appId: "1:435897047534:web:510cb59e62f6f4ba4756ff",
  measurementId: "G-RGB59X2QKJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app