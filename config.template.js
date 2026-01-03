// Firebase Configuration Template
// Copy this file to config.js and fill in your actual values

const firebaseConfig = {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",
    measurementId: "YOUR_MEASUREMENT_ID"
};

// EmailJS Configuration Template
const emailjsConfig = {
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    templateId: "YOUR_EMAILJS_TEMPLATE_ID"
};

// Admin Configuration
const adminEmails = ['admin@campus.edu', 'your-admin@email.com'];

// Export configurations
window.CONFIG = {
    firebase: firebaseConfig,
    emailjs: emailjsConfig,
    admins: adminEmails
};