// Firebase Service Handler
// This script bridges our app logic with Firebase Auth and Firestore

// Initialize Firebase only once
let app, auth, db;

function initFirebase() {
    if (typeof firebase !== 'undefined' && window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY") {
        // Only initialize if the user has provided real keys
        if (!firebase.apps.length) {
            app = firebase.initializeApp(window.FIREBASE_CONFIG);
            auth = firebase.auth();
            db = firebase.firestore();
            console.log("Firebase initialized successfully.");
            return true;
        }
    } else {
        console.warn("Firebase not configured or script missing. Falling back to localStorage mode.");
        return false;
    }
    return !!firebase.apps.length;
}

// --- AUTHENTICATION ---

async function signUpUser(name, email, password) {
    if (!initFirebase()) return fallbackSignUp(name, email, password);

    try {
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        // Save additional info to Firestore
        const userData = {
            id: user.uid,
            name: name,
            email: email,
            address: '',
            orders: [],
            payments: [],
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        
        await db.collection("users").doc(user.uid).set(userData);
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

async function loginUser(email, password) {
    if (!initFirebase()) return fallbackLogin(email, password);

    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        // Fetch full data from Firestore
        const doc = await db.collection("users").doc(user.uid).get();
        if (doc.exists) {
            const userData = doc.data();
            localStorage.setItem('currentUser', JSON.stringify(userData));
            localStorage.setItem('isLoggedIn', 'true');
            return { success: true };
        }
        return { success: false, error: "User profile not found." };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

async function signInWithGoogle() {
    if (!initFirebase()) return fallbackGoogleLogin();

    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        const result = await auth.signInWithPopup(provider);
        const user = result.user;
        
        // Check if user exists in Firestore
        const userRef = db.collection("users").doc(user.uid);
        const doc = await userRef.get();
        
        let userData;
        if (!doc.exists) {
            // New Google user
            userData = {
                id: user.uid,
                name: user.displayName,
                email: user.email,
                address: '',
                orders: [],
                payments: [],
                provider: 'google',
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            };
            await userRef.set(userData);
        } else {
            userData = doc.data();
        }
        
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

function signOutUser() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    if (initFirebase()) {
        auth.signOut();
    }
    window.location.href = 'login.html';
}

// --- DATABASE / ORDERS ---

async function saveOrder(orderData, paymentData, address) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return false;

    if (!initFirebase()) return fallbackSaveOrder(orderData, paymentData, address);

    try {
        const userRef = db.collection("users").doc(currentUser.id);
        
        await userRef.update({
            address: address,
            orders: firebase.firestore.FieldValue.arrayUnion(orderData),
            payments: firebase.firestore.FieldValue.arrayUnion(paymentData)
        });

        // Update local state
        currentUser.address = address;
        currentUser.orders.push(orderData);
        currentUser.payments.push(paymentData);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        return true;
    } catch (error) {
        console.error("Error saving order to Firestore:", error);
        return false;
    }
}

async function getAllUsers() {
    if (!initFirebase()) {
        return JSON.parse(localStorage.getItem('registeredUsers')) || [];
    }

    try {
        const snapshot = await db.collection("users").get();
        return snapshot.docs.map(doc => doc.data());
    } catch (error) {
        console.error("Error fetching all users:", error);
        return [];
    }
}

// --- FALLBACK LOGIC (LOCALSTORAGE) ---
// Keeps the app working if Firebase is not yet configured

function fallbackSignUp(name, email, password) {
    let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    if (users.some(u => u.email === email)) return { success: false, error: "Email exists" };
    
    const newUser = { id: 'USR' + Date.now(), name, email, password, address: '', orders: [], payments: [] };
    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    localStorage.setItem('isLoggedIn', 'true');
    return { success: true };
}

function fallbackLogin(email, password) {
    const users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('isLoggedIn', 'true');
        return { success: true };
    }
    return { success: false, error: "Invalid credentials" };
}

function fallbackGoogleLogin() {
    const googleUser = { id: 'G-USR' + Date.now(), name: 'Keshav Kumar', email: 'keshav@gmail.com', provider: 'google', address: '', orders: [], payments: [] };
    localStorage.setItem('currentUser', JSON.stringify(googleUser));
    localStorage.setItem('isLoggedIn', 'true');
    return { success: true };
}

function fallbackSaveOrder(orderData, paymentData, address) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    const idx = registeredUsers.findIndex(u => u.email === currentUser.email);
    
    if (idx !== -1) {
        registeredUsers[idx].address = address;
        registeredUsers[idx].orders.push(orderData);
        registeredUsers[idx].payments.push(paymentData);
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
        localStorage.setItem('currentUser', JSON.stringify(registeredUsers[idx]));
        return true;
    }
    return false;
}

// Global Exports
window.FirebaseService = {
    signUpUser,
    loginUser,
    signInWithGoogle,
    signOutUser,
    saveOrder,
    getAllUsers
};
