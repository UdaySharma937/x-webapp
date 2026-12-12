
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// keep your credentials 
const firebaseConfig = {
  apiKey: "AIzaSyAjZXXYu2T4GM8tetJIoek8JMdB0OJFD5o",
  authDomain: "garagego-8818f.firebaseapp.com",
  projectId: "garagego-8818f",
  storageBucket: "garagego-8818f.firebasestorage.app",
  messagingSenderId: "619804671381",
  appId: "1:619804671381:web:1e609863a98cb85a438a9c",
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
