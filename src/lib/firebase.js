// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: 'ai-automation-22cb6.firebaseapp.com',
  projectId: 'ai-automation-22cb6',
  storageBucket: 'ai-automation-22cb6.firebasestorage.app',
  messagingSenderId: '216407988213',
  appId: '1:216407988213:web:d795c6834756ccfaeff2bc'
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)

export const googleProvider = new GoogleAuthProvider()
