const firebaseDb = require("../config/firebase");

/**
 * Tracking Controller
 * Collects data for NoSQL (Firebase) following Query Driven Design
 */
exports.trackEvent = async (req, res) => {
  try {
    if (!firebaseDb) {
      console.warn("Tracking skipped: Firebase not initialized");
      return res.status(503).json({ message: "Tracking service temporarily unavailable" });
    }

    const { eventType, productName, price } = req.body;
    
    const eventData = {
      eventType: eventType || "page_view",
      productName: productName || "N/A",
      price: price || 0,
      timestamp: new Date().toISOString(),
      userAgent: req.headers["user-agent"],
      platform: "web-store"
    };

    const docRef = await firebaseDb.collection("events").add(eventData);

    res.status(201).json({
      message: "Event tracked successfully",
      eventId: docRef.id
    });
  } catch (error) {
    console.error("Tracking Error:", error);
    res.status(500).json({ message: "Failed to track event" });
  }
};
