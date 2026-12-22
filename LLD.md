# Low-Level Design (LLD)
## SRK Solar – Smart Solar Management and Customer Experience Platform

## 1. Introduction

This document describes the internal implementation of the SRK Solar application, including its frontend components, backend modules, database models, API endpoints, and business logic.

The application uses React for the frontend and Node.js with Express for the backend. MongoDB is the primary database, while PostgreSQL provides an additional management reporting integration.

## 2. Project Structure

The repository is organized into frontend, backend, and documentation directories.

```text
SRK-New/
│
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── scripts/
│       ├── evaluations/
│       └── server.js
│
├── frontend/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── docs/
├── README.md
├── HLD.md
├── LLD.md
├── PRD.md
└── .gitignore
```

## 3. Frontend Implementation

### 3.1 Main Application

File: `frontend/src/App.jsx`

The application uses React Router to manage navigation.

Implemented routes:

| Route | Component | Access |
|---|---|---|
| `/` | Home | Public |
| `/solar-estimate` | SolarEstimate | Public |
| `/backend-test` | BackendTest | Public |
| `/management/login` | ManagementLogin | Public |
| `/management` | ManagementDashboard | Management |
| `/management/import` | ExcelImport | Management |
| `/call-center/login` | CallCentreLogin | Public |
| `/call-center` | CallCentreDashboard | Call Centre |

ProtectedRoute checks the user's authentication token and role before displaying protected pages.

### 3.2 Frontend Components

| Component | Responsibility |
|---|---|
| Navbar | Application navigation |
| Footer | Footer information |
| ProtectedRoute | Route authentication and authorization |
| BillUpload | Electricity bill upload interface |
| CustomerProfile | Customer information display |
| AIUsageMonitoring | AI usage information and reporting |

### 3.3 Frontend Services

File: `frontend/src/services/api.js`

This module centralizes communication with the backend.

It supports API operations such as:

- Authentication.
- Customer and enquiry operations.
- Electricity bill uploads.
- Management operations.
- Excel lead imports.
- Call activity operations.
- AI usage reporting.

The frontend uses asynchronous API requests to communicate with the backend.

## 4. Backend Implementation

### 4.1 Server Configuration

File: `backend/src/server.js`

The Express server:

1. Loads environment variables.
2. Initializes Express.
3. Configures CORS and JSON request parsing.
4. Registers request logging middleware.
5. Applies API rate limiting.
6. Registers API route groups.
7. Registers not-found and error-handling middleware.
8. Connects to MongoDB before starting the server.

The default development port is 5000.

The Express application is exported for automated testing. The server starts listening when the file is executed directly.

### 4.2 Controllers

Controllers contain the request-handling logic.

| Controller | Responsibility |
|---|---|
| authController.js | User authentication |
| userController.js | User operations |
| customerController.js | Customer and enquiry operations |
| customerManagementController.js | Management customer operations |
| electricityBillController.js | Bill upload, extraction, and analysis |
| excelImportController.js | Excel lead import |
| callActivityController.js | Call activity management |
| aiUsageController.js | AI usage reporting |
| postgresController.js | PostgreSQL customer reporting |

### 4.3 Middleware

The middleware directory contains:

- `authMiddleware.js`: Authentication and role authorization.
- `errorMiddleware.js`: Centralized error handling.
- `uploadMiddleware.js`: File upload configuration.
- `excelUploadMiddleware.js`: Excel upload configuration.
- `rateLimitMiddleware.js`: Request rate limiting.

## 5. Database Design

### 5.1 MongoDB Models

The application uses Mongoose schemas to define its primary database collections.

#### Customer

Stores officially registered customer information.

Important fields include:

- Name
- Phone
- Email
- Property details
- Monthly bill
- Location
- Customer status
- Source
- Official customer indicator
- Installation information
- Payment information
- Service request information

Management-controlled registration distinguishes official customers from website enquiries and imported leads.

#### WebsiteEnquiry

Stores enquiries submitted through the public website.

Important fields:

- Name
- Phone
- Email
- Property type
- Monthly electricity bill
- Location
- Enquiry status

Supported enquiry statuses include New, Contacted, Interested, Converted, and Rejected.

#### Lead

Stores leads imported through Excel.

Important fields:

- Name and contact information
- Property information
- Original imported data
- Import batch ID
- Import date
- Lead status
- Assigned staff member
- Converted customer reference

Lead records remain separate from officially registered customers until management completes the conversion process.

#### User

Stores application user information.

Important fields:

- Name
- Email
- Hashed password
- Role
- Customer reference
- Active status

Supported roles include management, call centre, field staff, and customer.

#### ElectricityBill

Stores uploaded electricity bill information.

Important fields:

- Customer reference or website enquiry reference
- Original file name
- File path
- MIME type
- File size
- Extracted text
- Parsed bill information
- AI analysis
- Solar recommendation
- Processing status

A bill is associated with exactly one customer or website enquiry.

Supported statuses include Uploaded, Processing, Processed, and Failed.

#### CallActivity

Stores call-centre activity.

Important fields:

- Lead reference
- Staff reference
- Staff name
- Call outcome
- Customer response
- Notes
- Follow-up date

Call outcomes include Answered, Not Answered, Busy, Switched Off, and Wrong Number.

Customer responses include Interested, Not Interested, Callback Requested, and No Response.

#### AIUsageLog

Stores information about AI service execution.

Important fields:

- Provider
- Model
- Operation
- Prompt tokens
- Completion tokens
- Total tokens
- Status
- Error message
- Electricity bill reference
- Execution duration

The schema also includes indexes for usage reporting.

## 6. Electricity Bill Processing Logic

File: `backend/src/controllers/electricityBillController.js`

The bill processing workflow follows these steps:

1. Validate the uploaded file and associated record ID.
2. Find the associated website enquiry or registered customer.
3. Extract text from the uploaded PDF.
4. Parse available bill details using the rule-based parser.
5. Send extracted text to Groq for AI-based extraction.
6. If Groq fails, attempt extraction using Gemini.
7. Merge available AI results with parser results.
8. Validate important bill values such as units consumed and total bill.
9. Request a Gemini solar recommendation when AI extraction succeeds.
10. Use the backend solar calculator as a fallback when necessary.
11. Save the electricity bill record.
12. Record AI usage information.
13. Return the processing result to the frontend.

The system retains available parser information when AI providers fail, provided sufficient valid information is available for further calculation.

## 7. AI Service Implementation

### 7.1 Groq Service

File: `backend/src/services/groqService.js`

The Groq service:

- Validates input bill text.
- Limits the input text length.
- Uses the configured Groq model.
- Requests structured JSON output.
- Extracts electricity bill information.
- Returns provider, model, usage, and analysis information.

### 7.2 Gemini Service

File: `backend/src/services/geminiService.js`

The Gemini service:

- Validates bill text.
- Uses a defined structured output schema.
- Extracts electricity bill information.
- Supports solar recommendation generation.
- Uses function calling for backend solar calculation when sufficient information is available.

The backend executes the solar calculation function and provides its result to Gemini for explanation.

The AI is instructed not to change verified calculation values or invent missing bill information.

### 7.3 AI Usage Logger

File: `backend/src/services/aiUsageLogger.js`

The usage logger records AI provider activity, including token consumption, model, operation, status, duration, and errors.

This information supports management monitoring and analysis of AI usage.

## 8. Solar Calculation Logic

File: `backend/src/services/solarCalculatorService.js`

The solar calculator generates preliminary solar estimates.

### Calculation Assumptions

- Monthly generation per kW = 120 units.
- Bill savings factor = 0.75.
- Recommended capacity is rounded up to the nearest 0.5 kW.

### Calculation Steps

**Step 1: Calculate required capacity**

Required capacity:

`Monthly Units Consumed / 120`

**Step 2: Round recommended capacity**

Recommended capacity:

`Ceiling(Required Capacity × 2) / 2`

**Step 3: Calculate estimated generation**

Estimated generation:

`Recommended Capacity × 120`

**Step 4: Calculate average electricity cost**

Average cost per unit:

`Monthly Electricity Bill / Monthly Units Consumed`

**Step 5: Estimate monthly savings**

Estimated monthly savings:

`Minimum of (Monthly Bill, Estimated Generation × Average Cost per Unit × 0.75)`

**Step 6: Estimate annual savings**

Estimated annual savings:

`Estimated Monthly Savings × 12`

The calculator validates that the units consumed and monthly bill are finite positive numbers.

The output includes recommended capacity, estimated monthly generation, current monthly bill, estimated monthly savings, estimated annual savings, and calculation assumptions.

Installation cost and payback period are not calculated by the current implementation.

## 9. PDF Processing and Bill Parsing

Files:

- `backend/src/services/pdfService.js`
- `backend/src/services/billParserService.js`

The PDF service extracts text from uploaded PDF documents.

The bill parser identifies available electricity bill information using rule-based parsing.

The extracted information is used as a fallback and is combined with AI extraction results when available.

## 10. Excel Lead Import

File: `backend/src/controllers/excelImportController.js`

The Excel import module processes uploaded spreadsheet files.

It supports importing lead information into the Lead collection.

Original imported data is preserved so that source spreadsheet information can be retained.

Imported leads are kept separate from officially registered customers.

## 11. Authentication and Authorization

Authentication is implemented using JWT.

Passwords are hashed using bcryptjs.

Protected backend endpoints use authentication middleware.

Role-based authorization restricts access to management-only operations.

The frontend also uses protected routes to restrict dashboard access based on the authenticated user's role.

## 12. PostgreSQL Reporting

Files:

- `backend/src/config/postgres.js`
- `backend/src/controllers/postgresController.js`
- `backend/src/routes/postgresRoutes.js`

PostgreSQL is used for an additional management reporting integration.

The customer report endpoint performs SQL JOIN operations across:

- `solar_customers`
- `solar_installations`
- `solar_payments`

The endpoint is protected by authentication and management-role authorization.

MongoDB remains the primary database for the main application workflows.

## 13. API Response and Error Handling

The backend uses HTTP status codes to communicate request results.

Examples include:

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request |
| 401 | Authentication required or invalid |
| 403 | Access forbidden |
| 404 | Resource not found |
| 500 | Internal server error |

Centralized error middleware handles errors that reach the Express error-handling layer.

Controllers also handle operation-specific validation and failure responses.

## 14. Environment Configuration

Sensitive values and external service configuration are loaded through environment variables.

Examples include:

- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `GROQ_API_KEY`
- `GEMINI_API_KEY`
- `PGHOST`
- `PGPORT`
- `PGDATABASE`
- `PGUSER`
- `PGPASSWORD`

Actual credentials must be stored in the local environment configuration and must not be committed to Git.

## 15. Testing and Development

The backend includes Jest and Supertest for automated API testing.

Available backend scripts include:

- `npm start`
- `npm run dev`
- `npm test`

The frontend uses Vite for development and production builds.

Available frontend scripts include:

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run preview`

These scripts provide the project's development, build, and testing workflows.

## 16. Conclusion

The SRK Solar implementation uses modular frontend and backend components to support customer enquiries, customer management, lead imports, electricity bill processing, AI-assisted extraction, solar estimation, and reporting.

The separation of controllers, services, middleware, and database models makes the application easier to maintain and extend.