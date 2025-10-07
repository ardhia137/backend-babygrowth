// File: services/firestore.js

const admin = require("firebase-admin");
const serviceAccount = require("../config/babygrowth-firebase.json");

// 1. Inisialisasi Firebase HANYA SEKALI di bagian atas
try {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://babygrowth-c9188-default-rtdb.asia-southeast1.firebasedatabase.app",
  });
  console.log("✅ Firebase connected successfully");
} catch (error) {
  // Hindari error jika sudah diinisialisasi di tempat lain (hot-reloading)
  if (error.code !== 'app/duplicate-app') {
    console.error("🔥 Firebase initialization failed:", error);
  }
}

// 2. Dapatkan instance firestore
const firestore = admin.firestore();

// 3. Definisikan semua fungsi helper Anda
async function storeData(collectionName, id, data) {
    try {
        if (collectionName !== 'users' && collectionName !== 'recipes') {
            throw new Error("Invalid collection name. Must be 'users' or 'recipes'");
        }
        await firestore.collection(collectionName).doc(id).set(data);
        console.log(`✅ Data stored in '${collectionName}' with ID: ${id}`);
    } catch (error) {
        console.error(`❌ Error storing data:`, error);
        throw error;
    }
}

async function storePredict(id, data) {
    try {
        await firestore.collection('predictions').doc(id).set(data);
        console.log(`✅ Prediction stored for ID: ${id}`);
    } catch (error) {
        console.error(`❌ Error storing prediction:`, error);
        throw error;
    }
}

async function updateData(collectionName, id, data) {
    try {
        if (collectionName !== 'users' && collectionName !== 'recipes') {
            throw new Error("Invalid collection name. Must be 'users' or 'recipes'");
        }
        const docRef = firestore.collection(collectionName).doc(id);
        const docSnapshot = await docRef.get();
        if (!docSnapshot.exists) {
            throw new Error(`Document with ID ${id} does not exist in '${collectionName}'`);
        }
        await docRef.update(data);
        console.log(`✅ Data updated for ID: ${id}`);
    } catch (error) {
        console.error(`❌ Error updating data:`, error);
        throw error;
    }
}

// 4. Ekspor SEMUANYA dalam satu objek di bagian paling akhir
module.exports = {
  firestore, // Ekspor instance firestore agar bisa diakses langsung
  storeData,
  storePredict,
  updateData,
};