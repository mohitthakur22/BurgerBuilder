import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyANlBfXvUc_4eLsrlw7MJKeoUN0z1Pu7og",
    authDomain: "fir-login-c1abc.firebaseapp.com",
    projectId: "fir-login-c1abc",
    storageBucket: "fir-login-c1abc.appspot.com",
    messagingSenderId: "574205142147",
    appId: "1:574205142147:web:f2356f546a4cb53475a7b6",
    measurementId: "G-LJH30BVXG5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth();
export { app, auth }