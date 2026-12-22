# Product Requirements Document (PRD)
## SRK Solar – Smart Solar Management & Customer Experience Platform

## 1. Project Overview

SRK Solar is a full-stack web application designed to simplify solar enquiry management, electricity bill analysis, preliminary solar recommendations, customer management, and call-centre operations.

The platform provides a unified system for potential customers, management staff, and call-centre employees.

Its primary objective is to improve the solar customer journey by combining customer enquiries, AI-assisted electricity bill analysis, solar estimation, lead management, and business operations.

## 2. Problem Statement

Solar businesses handle enquiries, customer information, electricity bills, and follow-up activities through different channels and processes.

This can create challenges such as:

- Difficulty maintaining organized customer records.
- Manual processing of electricity bill information.
- Time-consuming preliminary solar assessments.
- Difficulty tracking potential customers and imported leads.
- Limited visibility into call-centre performance.
- Scattered information about customer interactions and follow-ups.

SRK Solar addresses these challenges through a centralized web-based platform.

## 3. Project Objectives

The main objectives are:

1. Provide an online platform for solar enquiries.
2. Allow customers to upload electricity bills.
3. Extract relevant electricity bill information using AI and document processing.
4. Generate preliminary solar capacity and savings estimates.
5. Provide management with customer and lead management capabilities.
6. Support Excel-based lead imports.
7. Track call-centre activities and follow-ups.
8. Monitor AI service usage and execution results.
9. Provide additional management reporting through PostgreSQL integration.

## 4. Target Users

### 4.1 Public Visitors and Potential Customers

Users who visit the website to learn about solar solutions, submit enquiries, and request preliminary solar estimates.

### 4.2 Management

Management users are responsible for:

- Registering official customers.
- Managing customer information.
- Reviewing website enquiries.
- Importing and managing Excel leads.
- Monitoring call-centre performance.
- Reviewing call activities and follow-ups.
- Accessing AI usage information.

### 4.3 Call-Centre Employees

Call-centre employees are responsible for:

- Viewing assigned leads.
- Accessing lead contact information.
- Recording call activities.
- Updating customer responses.
- Scheduling follow-ups.

## 5. Functional Requirements

### 5.1 Public Website

The system shall:

- Display company information and solar solutions.
- Provide a customer enquiry form.
- Collect relevant customer and property information.
- Provide access to the solar estimate interface.
- Allow electricity bill uploads.

### 5.2 Electricity Bill Analysis

The system shall:

- Accept supported electricity bill documents.
- Validate uploaded files.
- Extract text from PDF documents.
- Parse relevant electricity bill information.
- Use AI services for structured information extraction.
- Combine available AI and parser results.
- Handle AI provider failures through fallback processing.
- Store bill processing information.
- Display preliminary solar estimates when sufficient information is available.

### 5.3 AI Solar Advisor

The system shall integrate AI services to support electricity bill analysis and solar recommendations.

The AI processing workflow shall:

1. Receive extracted electricity bill text.
2. Validate the input.
3. Request structured information extraction.
4. Use Groq as the primary extraction provider.
5. Attempt Gemini extraction when Groq fails.
6. Use Gemini for AI-assisted solar recommendation generation when appropriate.
7. Record AI usage information.
8. Preserve available parser results when AI processing fails.

The AI system must not invent missing electricity bill values or present preliminary estimates as guaranteed savings.

### 5.4 Solar Estimation

The system shall calculate:

- Recommended solar capacity.
- Estimated monthly electricity generation.
- Estimated monthly savings.
- Estimated annual savings.

The current calculation assumptions include:

- 120 units of estimated monthly generation per kW.
- A 75% estimated bill savings factor.
- Capacity rounding to the nearest 0.5 kW, rounded upward.

The estimates are preliminary and depend on actual installation conditions, location, roof characteristics, shading, tariffs, and system design.

### 5.5 Management Dashboard

The management dashboard shall provide access to:

- Overview information.
- Existing customers.
- Website enquiries.
- Excel leads.
- Call-centre performance.
- AI usage monitoring.

Management shall be able to review customer information, enquiry details, lead records, and calling activities.

Official customer registration is controlled by management.

### 5.6 Customer Management

The system shall maintain official customer records separately from website enquiries and imported leads.

Customer information may include:

- Name.
- Phone number.
- Email address.
- Property type.
- Monthly electricity bill.
- Location.
- Customer source.
- Installation information.
- Payment information.
- Service request information.

### 5.7 Website Enquiry Management

The system shall store enquiries submitted through the public website.

Enquiries shall have statuses such as:

- New.
- Contacted.
- Interested.
- Converted.
- Rejected.

A website enquiry shall not automatically become an official customer merely because the person expresses interest.

### 5.8 Excel Lead Import

The system shall:

- Accept Excel spreadsheet uploads.
- Process spreadsheet records.
- Store imported leads in MongoDB.
- Preserve original imported data.
- Maintain lead records separately from official customers.
- Support lead management through the management dashboard.

### 5.9 Call Centre Dashboard

The system shall:

- Provide authenticated call-centre access.
- Display assigned Excel leads.
- Allow employees to record call activities.
- Capture call outcomes and customer responses.
- Store notes and follow-up dates.
- Support management review of calling activities.

Supported customer responses include:

- Interested.
- Not Interested.
- Callback Requested.
- No Response.

An interested lead shall not automatically become an official customer. Management controls customer registration.

### 5.10 AI Usage Monitoring

The system shall maintain AI usage information, including:

- AI provider.
- Model.
- Operation.
- Prompt tokens.
- Completion tokens.
- Total tokens.
- Execution duration.
- Success or failure status.
- Error information.

Management can use this information to monitor AI service activity.

### 5.11 PostgreSQL Reporting

The system includes an additional PostgreSQL reporting integration.

The customer report functionality retrieves related customer, installation, and payment information using SQL JOIN operations.

MongoDB remains the primary application database.

## 6. Non-Functional Requirements

### 6.1 Security

- Sensitive configuration must be stored using environment variables.
- User passwords must be hashed.
- Authentication must use JWT.
- Protected operations must enforce role-based authorization.
- Backend endpoints must validate incoming requests.
- Uploaded files must undergo validation.
- API requests must use rate limiting where configured.

### 6.2 Reliability

- The backend must handle request errors.
- AI provider failures must not unnecessarily prevent available fallback processing.
- The system must preserve successfully extracted information.
- Database operations must handle failures appropriately.

### 6.3 Maintainability

- Frontend and backend responsibilities must remain separated.
- Backend functionality must be organized into routes, controllers, models, middleware, and services.
- Shared API communication must be centralized.
- Environment-specific configuration must not be hardcoded into sensitive application settings.

### 6.4 Usability

- Public users should be able to submit enquiries and upload bills through the interface.
- Management should have access to organized business information.
- Call-centre employees should have a dedicated interface for lead activities.
- Processing results and errors should be communicated clearly.

## 7. Data Requirements

The primary MongoDB collections include:

| Collection | Purpose |
|---|---|
| Customer | Official customer records |
| WebsiteEnquiry | Public website enquiries |
| Lead | Imported Excel leads |
| User | Application users and roles |
| ElectricityBill | Uploaded bills and analysis |
| CallActivity | Call-centre activity records |
| AIUsageLog | AI provider usage records |

PostgreSQL is used for additional management reporting.

## 8. Access Control Requirements

The platform supports role-based access.

| User Role | Access |
|---|---|
| Public Visitor | Public website and enquiry functionality |
| Management | Customer management, enquiries, leads, reports, and monitoring |
| Call Centre | Assigned leads and call activity management |
| Field Staff | Defined application role for field-related operations |
| Customer | Defined application role for customer-related operations |

Protected frontend routes and backend authorization middleware enforce access restrictions.

## 9. Technology Requirements

### Frontend
- React.
- JavaScript.
- Vite.
- React Router.
- Tailwind CSS.

### Backend
- Node.js.
- Express.js.
- REST APIs.

### Database
- MongoDB.
- Mongoose.
- PostgreSQL.
- node-postgres (`pg`).

### AI and Processing
- Groq API.
- Google Gemini API.
- PDF text extraction.
- Excel processing.
- Backend solar calculation service.

### Authentication and Testing
- JWT.
- bcryptjs.
- Jest.
- Supertest.

### Version Control
- Git.
- GitHub.

## 10. Out of Scope

The following capabilities are not part of the currently implemented project scope:

- Live inverter monitoring.
- Real-time solar panel performance tracking.
- AR/VR rooftop panel placement visualization.
- Automated government subsidy processing.
- Loan application management.
- Guaranteed installation cost and payback calculations.
- Automated monthly customer notifications.
- Production integration with utility providers.

These may be considered for future development.

## 11. Success Criteria

The project will be considered successful when:

1. Public users can access the website and submit enquiries.
2. Electricity bill uploads can be processed through the backend.
3. Available bill information can be extracted and stored.
4. AI-assisted extraction and fallback processing work as implemented.
5. Preliminary solar estimates can be generated from valid inputs.
6. Management can access customer, enquiry, and lead information.
7. Excel leads can be imported and stored.
8. Call-centre activities can be recorded.
9. Role-based access restrictions are enforced.
10. AI usage information can be monitored.
11. The additional PostgreSQL reporting endpoint can retrieve related records.

## 12. Future Enhancements

Potential future improvements include:

- Advanced solar installation cost estimation.
- Rooftop suitability analysis.
- Solar panel placement visualization.
- Customer appointment booking.
- Installation progress tracking.
- Subsidy and loan progress tracking.
- Inverter monitoring.
- Automated customer notifications.
- Advanced analytics and reporting.

## 13. Conclusion

SRK Solar aims to provide an integrated platform for solar customer enquiries, electricity bill analysis, AI-assisted solar recommendations, customer management, lead imports, and call-centre operations.

The project combines web technologies, database management, AI integration, document processing, and backend business logic to improve the overall solar customer experience.

**SRK Solar – Smart Energy. Better Tomorrow.**
