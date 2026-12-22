# High-Level Design (HLD)
## SRK Solar – Smart Solar Management and Customer Experience Platform

## 1. Introduction

SRK Solar is a web-based solar management platform designed to simplify the customer journey and support business operations.

The platform allows users to submit solar enquiries, upload electricity bills, receive preliminary solar recommendations, and enables management and call-centre staff to manage customers, leads, and business activities.

## 2. System Architecture

The application follows a client-server architecture.

The major components are:

1. Frontend – React-based user interface.
2. Backend – Node.js and Express REST API.
3. Primary Database – MongoDB for application data.
4. Secondary Database – PostgreSQL for management reporting.
5. AI Services – Groq and Google Gemini for electricity bill analysis and solar recommendations.
6. File Processing – Multer and PDF extraction services for uploaded electricity bills.

### Architecture Diagram

```text
                  Users
                    |
                    v
          React Frontend (Vite)
                    |
              REST API Calls
                    |
                    v
          Node.js + Express Backend
                    |
       +------------+-------------+
       |            |             |
       v            v             v
  MongoDB      PostgreSQL     AI Services
 (Primary DB)  (Reporting)   Groq / Gemini
       |            |             |
       +------------+-------------+
                    |
                    v
          Bill Processing Services
                    |
          PDF Extraction and Parser
                    |
                    v
          Solar Calculation Service
                    |
                    v
          Results to Frontend
```

## 3. Technology Stack

### Frontend
- React 19
- JavaScript
- React Router
- Tailwind CSS
- Vite

### Backend
- Node.js
- Express.js
- REST API architecture
- JWT authentication
- Multer for file uploads

### Databases
- MongoDB with Mongoose
- PostgreSQL with node-postgres (`pg`)

### AI Integration
- Groq API
- Google Gemini API
- Structured AI responses
- AI usage monitoring

### Development and Testing
- Git and GitHub
- Jest
- Supertest
- Nodemon
- ESLint

## 4. Frontend Architecture

The frontend is responsible for user interaction and displaying information received from the backend.

The main pages include:

| Page | Responsibility |
|---|---|
| Home | Displays company information |
| Solar Estimate | Collects customer enquiry details |
| Backend Test | Checks backend connectivity |
| Management Login | Management authentication |
| Management Dashboard | Customer and business management |
| Excel Import | Imports lead information |
| Call Centre Login | Call-centre authentication |
| Call Centre Dashboard | Lead calling and follow-up management |

Protected routes restrict management and call-centre pages based on user roles.

The frontend communicates with the backend through REST API requests using a centralized API service.

## 5. Backend Architecture

The backend follows a modular structure that separates application responsibilities.

### Main Components

- Routes: Define API endpoints.
- Controllers: Handle incoming requests and business logic.
- Models: Define database schemas.
- Middleware: Handle authentication, authorization, rate limiting, and errors.
- Services: Handle AI integration, PDF processing, bill parsing, solar calculations, and usage logging.

### Main API Route Groups

| Route | Purpose |
|---|---|
| `/api/health` | Backend health check |
| `/api/customers` | Customer and enquiry operations |
| `/api/electricity-bills` | Electricity bill uploads and analysis |
| `/api/auth` | Authentication |
| `/api/users` | User operations |
| `/api/customer-management` | Management customer operations |
| `/api/call-activities` | Call-centre activity tracking |
| `/api/customer-imports` | Excel lead imports |
| `/api/postgres` | PostgreSQL reporting |
| `/api/ai-usage` | AI usage monitoring |

## 6. Database Architecture

### MongoDB

MongoDB is the primary application database.

The main collections are:

- Customer
- WebsiteEnquiry
- Lead
- User
- ElectricityBill
- CallActivity
- AIUsageLog

The collections maintain customer information, enquiries, imported leads, users, uploaded bills, calling activities, and AI usage records.

### PostgreSQL

PostgreSQL is used as an additional management reporting integration.

The customer report endpoint retrieves information by joining:

- `solar_customers`
- `solar_installations`
- `solar_payments`

MongoDB remains the primary database for the application's main workflows.

## 7. Electricity Bill Processing Architecture

The electricity bill processing workflow is:

1. The user submits an enquiry.
2. The user uploads an electricity bill.
3. The backend validates the uploaded file and associated customer or enquiry.
4. PDF text is extracted using the PDF processing service.
5. The bill parser extracts available information using rule-based parsing.
6. Groq is attempted for AI-based extraction.
7. If Groq fails, Gemini is attempted as a fallback.
8. AI extraction results are combined with the parser results.
9. The backend validates the extracted units and bill amount.
10. The solar calculator generates a preliminary recommendation.
11. AI usage information is recorded.
12. The result is returned to the frontend.

If AI extraction fails, the system can retain parser results as a fallback where sufficient information is available.

## 8. AI Integration Architecture

The platform integrates two AI providers:

### Groq
- Used for primary electricity bill information extraction.
- Generates structured JSON responses.
- Validates bill text before processing.

### Google Gemini
- Used as a fallback for electricity bill extraction.
- Generates structured output using a defined schema.
- Supports AI-assisted solar recommendations.
- Uses a backend solar calculation function when sufficient information is available.

AI-generated recommendations are based on backend-calculated values. The system presents them as preliminary estimates rather than guaranteed savings.

### AI Usage Monitoring

AI usage logs record information such as:

- Provider
- Model
- Operation
- Prompt tokens
- Completion tokens
- Total tokens
- Execution duration
- Success or failure status

## 9. Solar Calculation Architecture

The solar calculator uses extracted electricity consumption and bill information.

Current calculation assumptions:

- Estimated monthly generation: 120 units per kW.
- Estimated bill savings factor: 75%.
- Recommended capacity is rounded up to the nearest 0.5 kW.

The service calculates:

- Recommended solar capacity.
- Estimated monthly generation.
- Estimated monthly savings.
- Estimated annual savings.

These values are preliminary estimates. Actual performance depends on location, roof conditions, shading, electricity tariffs, system design, and applicable utility rules.

## 10. Security and Reliability

The platform incorporates the following practices:

- Environment variables for sensitive configuration.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based access control.
- Protected frontend routes.
- Backend request validation.
- API rate limiting.
- Centralized error handling.
- File upload validation.
- AI provider fallback handling.
- AI usage logging.

## 11. Deployment Architecture

The application is structured so that the frontend, backend, MongoDB, PostgreSQL integration, and external AI services can be configured independently.

Environment variables are used for database connections, authentication secrets, and AI provider credentials.

The actual deployment environment can be configured separately from local development.

## 12. Conclusion

SRK Solar combines customer enquiry management, electricity bill processing, AI-assisted analysis, solar estimation, lead management, and business reporting in one platform.

Its modular architecture supports future improvements while maintaining separation between frontend, backend, database, and external service responsibilities.