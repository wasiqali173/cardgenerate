import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyAeQZD8NwDNygOUQ5KZvhs4QhAa8Is8OLQ",
    authDomain: "wasiqali23-8328d.firebaseapp.com",
    projectId: "wasiqali23-8328d",
    storageBucket: "wasiqali23-8328d.firebasestorage.app",
    messagingSenderId: "742547271334",
    appId: "1:742547271334:web:2337332fc8c4084bea8e67",
    measurementId: "G-QW4MS5HWY8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const sbtn = document.querySelector('#sbtn');
const lbtn = document.querySelector('#lbtn');

if (sbtn) {
    sbtn.addEventListener('click', () => {
        const email = document.querySelector('#semail').value.trim();
        const pass = document.querySelector('#spass').value.trim();
        createUserWithEmailAndPassword(auth, email, pass)
            .then(userCredential => {
                Swal.fire({
                    icon: 'success',
                    title: 'Signup Successful',
                    text: `Welcome, ${userCredential.user.email}!`,
                });
            })
            .catch(error => {
                Swal.fire({
                    icon: 'error',
                    title: 'Signup Failed',
                    text: error.message,
                });
            });
    });
}

if (lbtn) {
    lbtn.addEventListener('click', () => {
        const email = document.querySelector('#lemail').value.trim();
        const pass = document.querySelector('#lpass').value.trim();
        signInWithEmailAndPassword(auth, email, pass)
            .then(userCredential => {
                Swal.fire({
                    icon: 'success',
                    title: 'Login Successful',
                    text: `Welcome back, ${userCredential.user.email}!`,
                    timer: 1500,
                    showConfirmButton: false
                }).then(() => {
                    location.href = "dashboard.html";
                });
            })
            .catch(error => {
                Swal.fire({
                    icon: 'error',
                    title: 'Login Failed',
                    text: error.message,
                });
            });

    });
}



