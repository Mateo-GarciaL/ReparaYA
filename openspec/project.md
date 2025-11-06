# **Project Context**

## **Purpose**

ReparaYa is a responsive web marketplace designed to efficiently connect clients with verified local service contractors (e.g., plumbing, electricity, carpentry) in the Guadalajara Metropolitan Area. The platform aims to solve the problem of finding reliable contractors by providing transparent pricing, a verified review system, secure payments (via Stripe), and integrated messaging.

## **Tech Stack**

* **Frontend:** React, Tailwind CSS  
* **Backend:** Node.js, Express  
* **Database:** PostgreSQL  
* **ORM:** Prisma  
* **Cache:** Redis  
* **Cloud Provider:** AWS  
* **AWS Services:**  
  * S3 (Photo Storage)  
  * SES (Transactional Email)  
  * Amazon Location Service (Geocoding)  
  * CloudWatch (Monitoring, Logs, Custom Metrics)  
  * Elastic Load Balancing (ALB)  
  * Auto Scaling Groups (ASG)  
* **Payments:** Stripe (Checkout for clients, Connect Express for contractor onboarding/payouts)  
* **Infrastructure as Code (IaC):** Terraform  
* **Testing:** Jest, Supertest, React Testing Library, Cypress/Playwright

## **Project Conventions**

### **Code Style**

* Follow standard JavaScript/TypeScript conventions (ESLint).  
* Use Prettier for automated code formatting.  
* Naming: camelCase for variables/functions, PascalCase for components/classes.

### **Architecture Patterns**

* **Monolith Modular:** A 3-tier monolithic application for the MVP to ensure speed of development.  
* **Frontend:** React components, Context API (or Zustand) for state management, React Router for routing.  
* **Backend:** Node.js \+ Express with a service-oriented structure (Controllers \-\> Services \-\> Repositories).  
* **Database:** Relational schema managed by Prisma ORM.  
* **Messaging System:** Uses a "Hot/Cold" storage pattern.  
  * **Hot Storage (Redis):** Stores recent messages (e.g., last 10-20) for fast initial chat loading.  
  * **Cold Storage (PostgreSQL):** Stores the entire message history permanently. Older messages are paginated and loaded from here on-demand (e.g., "scroll to load").

### **Scalability and Performance**

* **Horizontal Scaling:** The application is designed to be stateless. Production environments will run on EC2 instances managed by an Auto Scaling Group (ASG) and fronted by an Application Load Balancer (ALB).  
* **Base Configuration:** A base scaling configuration (min 1, max 1\) will be available for setup in dev/staging to test the architecture, with a separate script to provision it.

### **Observability**

* **Logging:** All services use structured JSON logging (e.g., via Pino/Winston) to send logs to CloudWatch Logs.  
* **Metrics:** Custom CloudWatch metrics are pushed from the backend for key business and performance indicators (e.g., user.registration.success, booking.payment.failed, p95.search.latency).  
* **Dashboards:** CloudWatch Dashboards are used to visualize KPIs (GMV, new users, error rates).  
* **Alarms:** CloudWatch Alarms are configured to trigger on NFR violations (e.g., P95 latency \> 1.2s, Error Rate \> 2%).  
* **Tracing:** All requests are tagged with a X-Request-ID to trace a user's flow through the logs.

### **Testing Strategy**

* **Unit Tests (\>=70% coverage):** Jest for backend logic (e.g., pricing calculations, validations) and React Testing Library for frontend components.  
* **Integration Tests:** Jest \+ Supertest to validate API endpoints, database interactions, and external service mocks.  
* **End-to-End (E2E) Tests:** Cypress or Playwright for critical user flows (e.g., registration, booking, payment, messaging).  
* **Performance Tests:** k6 or JMeter to ensure latency NFRs are met (e.g., P95 \< 1.2s on search).

### **Git Workflow**

* **Main Branch:** main (always deployable).  
* **Feature Branches:** All work must be done on feature branches (e.g., feat/FR-001-registration, fix/login-bug).  
* **Pull Requests (PRs):** All code must be merged into main via a PR.  
* **PR Requirements:** Must have at least one code review and pass all CI checks (lint, unit tests, integration tests).

## **Domain Context**

* **Core Entities:** Cliente (Client) and Contratista (Contractor).  
* **Location:** Focused on Zona Metropolitana de Guadalajara (ZMG).  
* **Pricing Model:** Complex calculation flow.  
  * B: Base price set by contractor.  
  * recargo: 0-20% markup if service is outside contractor's primary coverage.  
  * B': Adjusted base price (B \* (1 \+ recargo)).  
  * P: Public price (B' \* 1.15 \- 15% platform markup).  
* **Payment Flow:**  
  * anticipo: Client pays 20% of P to confirm booking.  
  * liquidacion: Remaining 80% of P is processed upon completion.  
  * comision\_plataforma: Platform retains 15% of B'.  
  * pago\_contratista: Contractor receives B' \- comision\_plataforma.

## **Important Constraints**

* **Performance:** Search (FR-005) P95 latency must be \<= 1.2s. Service detail (FR-007) P95 \<= 1.0s.  
* **Availability:** \>= 99.5% monthly uptime (NFR-003).  
* **Security:** Must mitigate OWASP Top 10 (NFR-007). No sensitive payment data (PAN/CVV) is to be stored; all processing is handled by Stripe.  
* **Privacy:** Must comply with LFPDPPP (NFR-008), including implementing ARCO rights.  
* **Accessibility:** Must meet WCAG 2.1 AA standards (NFR-011).  
* **Cost Control:** All AWS resources (EC2, RDS, etc.) provisioned via Terraform must be aggressively shut down after CI/CD test runs or via a manual "kill script" to control costs during development.

## **External Dependencies**

* **Stripe:** Critical for all payment processing (Checkout) and contractor payouts (Connect Express).  
* **AWS S3:** Used for storing all user-uploaded images (profile photos, service photos).  
* **AWS SES:** Used for all transactional emails (verification, notifications, receipts).  
* **Amazon Location Service:** Used for geocoding addresses to calculate service coverage and recargos.