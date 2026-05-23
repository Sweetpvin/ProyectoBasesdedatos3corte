const firebaseDb = require("../config/firebase");
const mysqlDb = require("../config/db");

/**
 * ETL Service
 * Extraction: Firebase Firestore (events collection)
 * Transformation: Map events to a structured sales format
 * Loading: MySQL (sales table)
 */
const runETL = async () => {
  console.log("Starting ETL process...");
  
  if (!firebaseDb) {
    throw new Error("ETL cannot run: Firebase not initialized.");
  }

  try {
    // 1. EXTRACTION
    const snapshot = await firebaseDb.collection("events").get();
    const events = [];
    snapshot.forEach(doc => {
      events.push({ id: doc.id, ...doc.data() });
    });

    console.log(`DEBUG: Total records found in Firebase: ${events.length}`);
    if (events.length > 0) {
      console.log("DEBUG: First record eventType:", events[0].eventType);
    }

    if (events.length === 0) {
      return { success: true, message: "No data to synchronize", count: 0 };
    }

    // 2. TRANSFORMATION & LOADING
    let loadedCount = 0;
    for (const event of events) {
      // Look for purchase events or track any event for testing
      if (event.eventType !== "purchase_click") {
        console.log(`DEBUG: Skipping event ${event.id} because type is ${event.eventType}`);
        continue;
      }

      const productName = event.productName || "Unknown";
      const price = parseFloat(event.price) || 0;
      const timestamp = event.timestamp ? new Date(event.timestamp).toISOString().slice(0, 19).replace('T', ' ') : new Date().toISOString().slice(0, 19).replace('T', ' ');
      const platform = event.platform || "web";

      const sql = "INSERT INTO sales (product, price, date, platform, firebase_id) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE firebase_id = firebase_id";
      
      await new Promise((resolve) => {
        mysqlDb.query(sql, [productName, price, timestamp, platform, event.id], (err, result) => {
          if (err) {
            console.error(`DEBUG: Error loading record ${event.id}:`, err.message);
            resolve();
          } else {
            loadedCount++;
            resolve(result);
          }
        });
      });
    }

    console.log(`ETL completed. Synchronized ${loadedCount} purchase records to MySQL`);
    return { success: true, count: loadedCount };

  } catch (error) {
    console.error("ETL Process failed:", error);
    throw error;
  }
};

module.exports = { runETL };
