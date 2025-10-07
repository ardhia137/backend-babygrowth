const admin = require("firebase-admin");
const path = require("path");

const serviceAccount = require("../config/babygrowth-firebase.json");

try {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://babygrowth-c9188-default-rtdb.asia-southeast1.firebasedatabase.app",
  });

  console.log("✅ Firebase connected successfully");
} catch (error) {
  console.error("🔥 Firebase initialization failed:", error);
}

const firestore = admin.firestore();

module.exports = { admin, firestore };
