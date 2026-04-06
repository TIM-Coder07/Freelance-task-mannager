// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyABw95eal1k7RsBX4_4POk7KRrpfw0gccI",
  authDomain: "freelance-task-manager-c68f2.firebaseapp.com",
  projectId: "freelance-task-manager-c68f2",
  storageBucket: "freelance-task-manager-c68f2.firebasestorage.app",
  messagingSenderId: "326839721190",
  appId: "1:326839721190:web:042a8c786e11f3815d2f27"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

export default auth