// Validate and sanitize public website enquiry requests

const validateWebsiteEnquiry = (req, res, next) => {
  const allowedFields = [
    "name",
    "phone",
    "email",
    "propertyType",
    "monthlyBill",
    "location",
  ];

  const body = req.body;

  // Ensure request body is a normal object
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({
      success: false,
      message: "Invalid request body.",
    });
  }

  // Reject unexpected fields and MongoDB operators
  const unexpectedFields = Object.keys(body).filter(
    (key) =>
      !allowedFields.includes(key) ||
      key.startsWith("$") ||
      key.includes(".")
  );

  if (unexpectedFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Request contains unsupported fields.",
    });
  }

  // Ensure text fields contain strings
  const textFields = [
    "name",
    "phone",
    "email",
    "propertyType",
    "location",
  ];

  for (const field of textFields) {
    if (
      body[field] !== undefined &&
      typeof body[field] !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: `${field} must be a text value.`,
      });
    }
  }

  // Trim user-provided text
  for (const field of textFields) {
    if (typeof body[field] === "string") {
      body[field] = body[field].trim();
    }
  }

  // Required field validation
  if (
    !body.name ||
    !body.phone ||
    !body.propertyType ||
    body.monthlyBill === undefined ||
    !body.location
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide all required customer details.",
    });
  }

  // Name validation
  if (body.name.length > 100) {
    return res.status(400).json({
      success: false,
      message: "Name cannot exceed 100 characters.",
    });
  }

  // Phone validation
  const phoneDigits = body.phone.replace(/\D/g, "");

  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid phone number.",
    });
  }

  // Email validation
  if (
    body.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  if (body.email && body.email.length > 254) {
    return res.status(400).json({
      success: false,
      message: "Email address is too long.",
    });
  }

  // Monthly electricity bill validation
  const billAmount = Number(body.monthlyBill);

  if (
    body.monthlyBill === "" ||
    !Number.isFinite(billAmount) ||
    billAmount < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid monthly electricity bill.",
    });
  }

  if (billAmount > 100000000) {
    return res.status(400).json({
      success: false,
      message: "Monthly bill amount is too large.",
    });
  }

  // Store normalized value for the controller
  body.monthlyBill = billAmount;

  // Location validation
  if (body.location.length > 200) {
    return res.status(400).json({
      success: false,
      message: "Location cannot exceed 200 characters.",
    });
  }

  next();
};

module.exports = validateWebsiteEnquiry;