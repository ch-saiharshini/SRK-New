const express = require("express");
const router = express.Router();

// Import customer controller
const customerController = require("../controllers/customerController.js");

// Import validation middleware
const validateWebsiteEnquiry = require("../middlewares/validateWebsiteEnquiry");

// Create customer enquiry with validation
router.post(
  "/",
  validateWebsiteEnquiry,
  customerController.createCustomer
);

module.exports = router;