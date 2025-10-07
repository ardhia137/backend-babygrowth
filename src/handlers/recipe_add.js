const admin = require("firebase-admin");
const serviceAccount = require("../config/babygrowth-firebase.json"); // <-- PASTIKAN PATH INI BENAR

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://babygrowth-c9188-default-rtdb.asia-southeast1.firebasedatabase.app", // <-- PASTIKAN URL INI BENAR
});

const firestore = admin.firestore();
const recipes = require("./recipe.json"); // <-- Pastikan recipe.json ada di folder yang sama

async function importRecipes() {
  if (!Array.isArray(recipes)) {
    console.error("❌ Error: File JSON harus berisi sebuah array dari objek resep.");
    return;
  }

  console.log(`🚀 Memulai impor untuk ${recipes.length} resep...`);

  const importPromises = recipes.map(async (recipeData, index) => {
    // 1. Buat ID baru sesuai format yang diinginkan (R1, R2, dst.)
    const newId = `R${index + 1}`; // `index` dimulai dari 0, jadi kita tambah 1

    // 2. Siapkan data yang akan disimpan ke Firestore
    // Kita salin data asli dan tambahkan/timpa properti 'id'
    const dataToSave = {
      ...recipeData, // Salin semua properti dari objek resep di JSON (name, ingredients, dll.)
      id: newId,     // Tambahkan atau timpa properti 'id' dengan ID baru yang kita buat
      createdAt: new Date().toISOString(), // Opsional: Tambahkan timestamp kapan data dibuat
      updatedAt: new Date().toISOString(), // Opsional: Tambahkan timestamp
    };

    try {
      // 3. Simpan ke Firestore menggunakan ID baru sebagai nama dokumen
      await firestore.collection("recipes").doc(newId).set(dataToSave);
      console.log(`✅ Berhasil mengimpor resep: ${dataToSave.name || newId}`);
    } catch (error) {
      console.error(`❌ Gagal mengimpor resep ke-${index + 1} (${newId}):`, error.message);
    }
  });

  await Promise.all(importPromises);
  console.log("🏁 Selesai. Semua data telah diproses.");
}

// Panggil fungsi untuk memulai proses impor
importRecipes();