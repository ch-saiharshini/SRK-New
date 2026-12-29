jest.mock("../src/controllers/electricityBillController", () => ({
  uploadElectricityBill: jest.fn((req, res) =>
    res.status(501).json({
      success: false,
      message: "Mocked during automated testing",
    })
  ),
}));

// Mock WebsiteEnquiry to avoid requiring a real database for these tests
jest.mock("../src/models/WebsiteEnquiry", () => ({
  create: jest.fn(async (data) => ({
    ...data,
    _id: "507f1f77bcf86cd799439011",
  })),
}));

const request = require("supertest");
const app = require("../src/server");

describe("SRK Solar API Tests", () => {
  test("GET / should return HTTP 200", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Welcome to SRK Solar API!");
  });

  test("GET /api/health should return HTTP 200", async () => {
    const response = await request(app).get("/api/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe("Operational");
  });

  test("Unknown endpoint should return HTTP 404", async () => {
    const response = await request(app).get("/api/invalid-endpoint");

    expect(response.statusCode).toBe(404);
    expect(response.body.success).toBe(false);
  });

  test("Login without credentials should return HTTP 400", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test("Protected profile should reject missing token with HTTP 401", async () => {
    const response = await request(app).get("/api/auth/profile");

    expect(response.statusCode).toBe(401);
    expect(response.body.success).toBe(false);
  });

  test("Login rate limiter should block excessive attempts", async () => {
    const requests = [];

    for (let i = 0; i < 11; i++) {
      requests.push(
        request(app).post("/api/auth/login").send({})
      );
    }

    const responses = await Promise.all(requests);

    expect(responses[10].statusCode).toBe(429);
    expect(responses[10].body.success).toBe(false);
  });

  // Website enquiry validation tests

  const validEnquiry = {
    name: "Test Customer",
    phone: "9876543210",
    email: "test@example.com",
    propertyType: "Residential",
    monthlyBill: 3500,
    location: "Hyderabad",
  };

  test("Valid website enquiry should return HTTP 201", async () => {
    const response = await request(app)
      .post("/api/customers")
      .send(validEnquiry);

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.name).toBe("Test Customer");
  });

  test("Missing required fields should return HTTP 400", async () => {
    const response = await request(app)
      .post("/api/customers")
      .send({ name: "Test Customer" });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test("Invalid phone number should return HTTP 400", async () => {
    const response = await request(app)
      .post("/api/customers")
      .send({
        ...validEnquiry,
        phone: "123",
      });

    expect(response.statusCode).toBe(400);
  });

  test("Invalid email should return HTTP 400", async () => {
    const response = await request(app)
      .post("/api/customers")
      .send({
        ...validEnquiry,
        email: "invalid-email",
      });

    expect(response.statusCode).toBe(400);
  });

  test("Negative monthly bill should return HTTP 400", async () => {
    const response = await request(app)
      .post("/api/customers")
      .send({
        ...validEnquiry,
        monthlyBill: -500,
      });

    expect(response.statusCode).toBe(400);
  });

  test("MongoDB operator injection should be rejected", async () => {
    const response = await request(app)
      .post("/api/customers")
      .send({
        ...validEnquiry,
        $where: "this.monthlyBill > 0",
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test("Unexpected request fields should be rejected", async () => {
    const response = await request(app)
      .post("/api/customers")
      .send({
        ...validEnquiry,
        isAdmin: true,
      });

    expect(response.statusCode).toBe(400);
  });
});