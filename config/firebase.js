const admin = require("firebase-admin");
require("dotenv").config();

let db;

try {
  const privateKey = process.env.FIREBASE_PRIVATE_KEY 
    ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') 
    : null;

  if (privateKey && privateKey.includes("BEGIN PRIVATE KEY")) {
    const serviceAccount = {
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: privateKey,
    };

    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      });
    }
    db = admin.firestore();
    console.log("Firebase initialized successfully");
  } else {
    console.warn("Firebase Private Key is missing or invalid. Firebase features will be disabled.");
  }
} catch (error) {
  console.error("Failed to initialize Firebase:", error.message);
  console.warn("Server will continue running without Firebase features.");
}

module.exports = db;
