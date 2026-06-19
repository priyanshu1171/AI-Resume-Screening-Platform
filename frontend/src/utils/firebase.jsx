// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAaHEpv6A6g_hluk8NfNCxt86jqIIWsmOk",
    authDomain: "ai-resume-analyser-36bfb.firebaseapp.com",
    projectId: "ai-resume-analyser-36bfb",
    storageBucket: "ai-resume-analyser-36bfb.firebasestorage.app",
    messagingSenderId: "73304372853",
    appId: "1:73304372853:web:08a5513b986f3fda0caa3c",
    measurementId: "G-HN127FJB7N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider };