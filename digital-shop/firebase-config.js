// Firebase Configuration
// To get these credentials:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project named "Keshav Kirana Store"
// 3. Add a Web App to your project
// 4. Copy the firebaseConfig object below

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
// Note: We are using the CDN version in the HTML files, so these will be available globally
// if you include the scripts in your HTML.

// This file is a template. Please replace the placeholders with your actual Firebase project credentials.
// For now, the app will continue to use localStorage as a fallback if Firebase is not properly configured.

window.FIREBASE_CONFIG = firebaseConfig;
