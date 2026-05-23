const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const etlController = require("../controllers/etlController");
const trackingController = require("../controllers/trackingController");

// User Routes
router.post("/users", userController.createUser);
router.get("/users", userController.getUsers);
router.get("/users/:id", userController.getUserById);
router.put("/users/:id", userController.updateUser);
router.delete("/users/:id", userController.deleteUser);
router.post("/login", userController.loginUser);

// ETL Routes
router.post("/etl/sync", etlController.triggerETL);

// Tracking / NoSQL Data Collection Routes
router.post("/tracking/event", trackingController.trackEvent);

module.exports = router;