# SRK Solar – Smart Solar Management & Customer Experience Platform

## 1. Project Overview

SRK Solar is a full-stack web application designed to simplify solar enquiry management, electricity bill analysis, solar recommendations, customer management, and call-centre operations.

The platform provides a unified system for potential customers, management staff, and call-centre employees.

Its objective is to improve the solar customer journey by combining solar enquiry management, AI-assisted electricity bill analysis, preliminary solar recommendations, and business operations in one platform.

## 2. Key Features

### Public Website
- Company information and solar solutions.
- Customer enquiry submission.
- Solar estimate interface.
- Electricity bill upload.

### AI Solar Advisor
- Electricity bill PDF upload.
- PDF text extraction.
- Structured electricity bill information extraction.
- Groq and Google Gemini API integration.
- Solar capacity and savings calculations.
- Fallback calculation engine when AI analysis is unavailable.
- AI usage monitoring.

### Management Dashboard
- Existing customer management.
- Website enquiry management.
- Excel lead management.
- Call-centre performance monitoring.
- Call history and follow-up tracking.
- Customer installation, payment, and service information.
- AI usage monitoring.

### Call Centre Dashboard
- Access assigned Excel leads.
- View lead contact information.
- Record call activities.
- Track Interested, Not Interested, and Callback Requested outcomes.
- Maintain follow-up information.

### Excel Lead Import
- Import Excel spreadsheets.
- Store imported lead records in MongoDB.
- Preserve original spreadsheet data.
- Keep imported leads separate from officially registered customers.

## 3. Technology Stack

**Frontend:** React 19, Vite, Tailwind CSS, React Router.

**Backend:** Node.js, Express.js.

**Primary Database:** MongoDB with Mongoose.

**Additional Reporting Database:** PostgreSQL with node-postgres (`pg`).

**AI Integration:** Groq API and Google Gemini API.

**Document Processing:** pdf-parse.

**Excel Processing:** xlsx.

**Authentication:** JWT and bcryptjs.

**API Testing:** Jest and Supertest.

**Version Control:** Git and GitHub.

## 4. System Architecture

The application follows a client-server architecture.

1. React frontend handles the user interface and asynchronous API requests.
2. Express backend provides REST API endpoints and business logic.
3. MongoDB stores customers, enquiries, leads, bills, users, and call activities.
4. Groq and Gemini provide AI-powered electricity bill analysis and recommendations.
5. The backend solar calculation engine provides preliminary estimates when AI analysis is unavailable.
6. PostgreSQL provides an additional management reporting integration.

## 5. Project Structure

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
│       └── server.js
│
├── frontend/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
├── docs/
├── README.md
├── .gitignore
└── package.json files
```

## 6. Project Setup

### Prerequisites

- Node.js and npm.
- MongoDB.
- Groq API key for AI extraction.
- Google Gemini API key for AI extraction and recommendations.

### Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Configure the backend `.env` file with the required environment variables.

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 7. Database

### MongoDB

The application uses MongoDB as its primary database.

Database name:

```text
srk_solar
```

Main collections:

- Customer
- WebsiteEnquiry
- Lead
- User
- ElectricityBill
- CallActivity
- AIUsageLog

MongoDB stores application data, including customer records, website enquiries, Excel leads, electricity bills, and call activities.

### PostgreSQL

PostgreSQL is used as an additional management reporting integration.

The customer report functionality retrieves related customer, installation, and payment information using SQL JOIN operations.

## 8. AI Solar Recommendation

The AI Solar Advisor integrates Groq and Google's Gemini API for electricity bill analysis and solar recommendations.

The application:

1. Extracts text from uploaded PDF bills.
2. Parses available electricity bill information.
3. Uses Groq for primary AI extraction.
4. Attempts Gemini extraction when Groq fails.
5. Uses Gemini for AI-assisted solar recommendations when appropriate.
6. Records AI usage information.

When AI analysis is unavailable, the system can use available PDF extraction results and its backend solar calculation engine to generate preliminary recommendations.

Fallback results are identified as calculator-generated estimates rather than AI-generated results.

## 9. Solar Calculation

The backend solar calculation service uses the following assumptions:

- Estimated monthly generation: 120 units per kW.
- Estimated bill savings factor: 75%.
- Recommended capacity is rounded upward to the nearest 0.5 kW.

The system calculates:

- Recommended solar capacity.
- Estimated monthly generation.
- Estimated monthly savings.
- Estimated annual savings.

These are preliminary estimates, not guaranteed savings.

## 10. Security and Engineering Practices

- Environment variables for sensitive configuration.
- JWT-based authentication.
- Password hashing with bcryptjs.
- Backend request validation.
- Role-based access control.
- Protected frontend routes.
- API rate limiting.
- Server-side error handling.
- File upload validation.
- AI provider fallback handling.
- Git version control.
- `.gitignore` protection for secrets and generated files.

## 11. Testing

The backend includes Jest and Supertest for automated API testing.

Backend commands:

```bash
npm start
npm run dev
npm test
```

Frontend commands:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## 12. Future Enhancements

Potential future improvements include:

- Rooftop suitability analysis.
- Solar panel placement visualization.
- Customer appointment booking.
- Installation progress tracking.
- Subsidy and loan progress tracking.
- Inverter monitoring.
- Automated customer notifications.
- Advanced business analytics.

## 13. Project Objective

The objective of SRK Solar is to improve the solar customer journey by combining solar enquiry management, electricity bill analysis, preliminary solar recommendations, and business operations in one platform.

**SRK Solar – Smart Energy. Better Tomorrow.**