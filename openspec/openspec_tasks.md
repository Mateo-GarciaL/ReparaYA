# **ReparaYa \- OpenSpec Task Breakdown**

This document breaks down each Functional Requirement (FR) from the PRD into actionable subtasks for development sprints.

### **Sprint 1: Autenticación y Gestión de Usuarios**

**FR-001: Registro de Usuarios**

* \[ \] BE: Create POST /auth/register endpoint.  
* \[ \] BE: Add validation (email unique, password strength 8+chars, 1 upper, 1 num, 1 symbol).  
* \[ \] BE: Implement bcrypt password hashing (cost factor 12).  
* \[ \] BE: Generate email verification token.  
* \[ \] BE: Integrate AWS SES to send verification email.  
* \[ \] BE: Create GET /auth/verify-email?token= endpoint.  
* \[ \] BE: Write unit tests for validation & registration service.  
* \[ \] FE: Create /register page and form component.  
* \[ \] FE: Add client-side validation for all fields.  
* \[ \] FE: Call API on submit and handle success/error states.  
* \[ \] FE: Create "Please check your email" page.  
* \[ \] FE: Create email verification landing page (handles token).

**FR-002: Inicio de Sesión**

* \[ \] BE: Create POST /auth/login endpoint.  
* \[ \] BE: Add validation (user exists, password matches).  
* \[ \] BE: Implement rate limiting (5 attempts/minute per IP).  
* \[ \] BE: Generate JWT (access: 24h, refresh: 7d) with secure secret.  
* \[ \] BE: Write unit tests for login service.  
* \[ \] FE: Create /login page and form component.  
* \[ \] FE: Call API on submit.  
* \[ \] FE: On success, store tokens securely (e.g., httpOnly cookie for refresh) and update auth context.  
* \[ \] FE: Handle error states (invalid credentials, blocked account).

**FR-003: Gestión de Perfiles**

* \[ \] BE: Create GET /api/users/me endpoint (returns auth'd user).  
* \[ \] BE: Create PATCH /api/users/me endpoint.  
* \[ \] BE: Add validation for editable fields (name length, phone format).  
* \[ \] BE: Implement S3 upload logic for profile photo (max 2MB, JPG/PNG).  
* \[ \] BE: Ensure email is NOT editable via this endpoint.  
* \[ \] FE: Create /profile page.  
* \[ \] FE: Add form to display and edit name, phone.  
* \[ \] FE: Add component for profile photo upload/preview.  
* \[ \] FE: Call API to fetch data on load and patch data on save.

**FR-004: Perfil de Contratista Extendido**

* \[ \] DB: Add contractor\_profile table (linked to user).  
* \[ \] DB: Add fields: accepts\_outside, outside\_markup\_percent, about, coverage (or link table).  
* \[ \] BE: Extend GET /api/users/me to include contractor profile if role=CONTRACTOR.  
* \[ \] BE: Create PATCH /api/users/me/contractor endpoint.  
* \[ \] BE: Add validation (markup enum, about length, min 1 municipality).  
* \[ \] FE: Create /profile/contractor tab/page.  
* \[ \] FE: Add form elements for about, accepts\_outside, markup.  
* \[ \] FE: Add component to select coverage (municipalities).  
* \[ \] FE: Call API to save contractor-specific data.

### **Sprint 2: Catálogo y Búsqueda de Servicios**

**FR-005: Listado de Servicios**

* \[ \] BE: Create GET /api/services endpoint.  
* \[ \] BE: Implement pagination logic (default 20, max 50).  
* \[ \] BE: Implement filters: category\_id, municipality\_id, min\_price, max\_price.  
* \[ \] BE: Implement sorting: price, rating, created\_at (asc/desc).  
* \[ \] BE: Ensure query only returns active: true services.  
* \[ \] BE: Optimize query (e.g., eager load contractor, category).  
* \[ \] DB: Add indexes on service(active, category\_id, contractor\_user\_id).  
* \[ \] FE: Create /services page.  
* \[ \] FE: Add filter components (sidebar/modals).  
* \[ \] FE: Add sorting dropdown.  
* \[ \] FE: Create ServiceCard component to display summary.  
* \[ \] FE: Implement pagination controls (page numbers, next/prev).  
* \[ \] FE: Fetch data on load and on filter/sort/page change.

**FR-006: Búsqueda de Servicios**

* \[ \] DB: Add searchable\_text column to service table.  
* \[ \] DB: Create GIN index on searchable\_text using to\_tsvector.  
* \[ \] BE: Create trigger to update searchable\_text on service create/update.  
* \[ \] BE: Create GET /api/services/search endpoint.  
* \[ \] BE: Add q parameter (min 3 chars).  
* \[ \] BE: Implement full-text search query (@@ plainto\_tsquery).  
* \[ \] BE: Combine search with other filters (category, etc.).  
* \[ \] FE: Add search bar to / (Home) and /services pages.  
* \[ \] FE: On search, navigate to /services/search?q=... or update services list.

**FR-007: Detalle de Servicio**

* \[ \] BE: Create GET /api/services/:id endpoint.  
* \[ \] BE: Implement query to join all required data (service, category, contractor profile, photos, schedule).  
* \[ \] BE: Ensure photos are served via CDN URL (if CloudFront is configured).  
* \[ \] BE: (Optional) Implement caching (e.g., Redis) for 5-15 mins.  
* \[ \] FE: Create /services/:id dynamic page.  
* \[ \] FE: Build layout to display all info (title, description, price, contractor card, photo gallery, schedule).  
* \[ \] FE: Add "Book Now" button.  
* \[ \] FE: Handle "Not Found" (404) state.

### **Sprint 3: Publicación y Gestión de Servicios**

**FR-008: Publicación de Servicio**

* \[ \] BE: Create POST /api/services endpoint (Contractor only).  
* \[ \] BE: Add validation: title (10-100), description (50-1000), price (\>0), hours (0.5-12).  
* \[ \] BE: Add validation for photos (max 5, \<=5MB, JPG/PNG).  
* \[ \] BE: Implement S3 upload logic for service photos (bucket: reparaya-service-photos).  
* \[ \] BE: Create service in DB and link photo URLs.  
* \[ \] FE: Create /services/new page (Contractor only).  
* \[ \] FE: Build form for all service fields.  
* \[ \] FE: Add multi-image upload component.  
* \[ \] FE: Call API on submit and redirect to new service page on success.

**FR-009: Edición de Servicio**

* \[ \] BE: Create PATCH /api/services/:id endpoint (Owner only).  
* \[ \] BE: Add logic to check for ownership.  
* \[ \] BE: Add logic to prevent editing if reservations.status is 'pending' (or similar).  
* \[ \] BE: Add logic to handle photo removal (delete from S3) and addition.  
* \[ \] FE: Create /services/:id/edit page (Owner only).  
* \[ \] FE: Pre-populate form from GET /api/services/:id.  
* \[ \] FE: Implement logic to manage existing and new photos.  
* \[ \] FE: Call API on save.

**FR-010: Gestión de Disponibilidad (Calendario)**

* \[ \] DB: Create service\_schedule table.  
* \[ \] BE: Create POST /api/services/:id/schedule endpoint (Owner only).  
* \[ \] BE: Add validation: day\_of\_week (0-6), start\_time \< end\_time, no overlaps.  
* \[ \] BE: Implement logic to delete old schedule and insert new one.  
* \[ \] FE: Create component for managing weekly schedule (e.g., 7-day view with time pickers).  
* \[ \] FE: Add component to /services/:id/edit page.  
* \[ \] FE: Call API to save schedule.

### **Sprint 4: Reservas y Checkout**

**FR-011: Creación de Reserva e Intento de Pago**

* \[ \] DB: Create reservation table.  
* \[ \] BE: Create POST /api/reservations endpoint (Client only).  
* \[ \] BE: Add validation: service\_id, address\_id, start\_at (is valid, not in past).  
* \[ \] BE: Implement availability check against service\_schedule and existing reservations.  
* \[ \] BE: Implement pricing calculation logic (B, B', P, anticipo, liquidacion).  
* \[ \] BE: Create reservation record with status: CREATED.  
* \[ \] BE: Integrate Stripe Checkout: create checkout.session for anticipo\_amount.  
* \[ \] BE: Return reservation\_id and checkout\_url in response.  
* \[ \] FE: Create /services/:id/book page (or modal).  
* \[ \] FE: Add calendar/time picker to select start\_at (fetching available slots).  
* \[ \] FE: Add address selector and notes field.  
* \[ \] FE: On submit, call API and redirect to checkout\_url.  
* \[ \] FE: Create /booking/success and /booking/cancel pages.

**FR-012: Manejo de Webhooks de Stripe**

* \[ \] BE: Create POST /api/webhooks/stripe endpoint.  
* \[ \] BE: Implement Stripe signature validation.  
* \[ \] DB: Create stripe\_events table (with event\_id UNIQUE) for idempotency.  
* \[ \] BE: Implement logic to INSERT event\_id; if duplicate, return 200\.  
* \[ \] BE: Create handler for checkout.session.completed.  
* \[ \] BE: In handler: update reservation.status to ON\_ROUTE.  
* \[ \] DB: Create payment table.  
* \[ \] BE: In handler: create payment record (type: ANTICIPO, status: SUCCEEDED).  
* \[ \] BE: In handler: trigger notification to contractor.  
* \[ \] BE: Add handlers for other events (e.g., payment\_intent.payment\_failed).  
* \[ \] Infra: Configure Stripe to send webhooks to this endpoint.

**FR-013: Estados Post-Pago**

* \[ \] DB: Add enum for reservation.status.  
* \[ \] DB: (Optional) Create reservation\_status\_log table for auditing.  
* \[ \] BE: Create state machine logic to validate transitions (e.g., CREATED \-\> ON\_ROUTE only).  
* \[ \] BE: Ensure all status-changing endpoints use this state machine.  
* \[ \] BE: Return 400 error on invalid transitions.

### **Sprint 5: Estados de Reserva y Mensajería**

**FR-014: Actualización de Estados por Contratista**

* \[ \] BE: Create PATCH /api/reservations/:id/mark-on-site (Owner only, validates from ON\_ROUTE).  
* \[ \] BE: Create PATCH /api/reservations/:id/mark-in-progress (Owner only, validates from ON\_SITE).  
* \[ \] BE: Create PATCH /api/reservations/:id/mark-completed (Owner only, validates from IN\_PROGRESS).  
* \[ \] BE: In mark-completed: schedule liquidación (e.g., via a job queue or cron).  
* \[ \] BE: (See FR-018) In mark-completed: trigger Stripe transfer logic.  
* \[ \] BE: Send notifications to client on each status change.  
* \[ \] FE: Create /reservations/:id page.  
* \[ \] FE: If user is contractor, show "Mark as..." buttons based on current state.  
* \[ \] FE: If user is client, show read-only timeline of states.

**FR-015: Mensajería Contextual (Hot/Cold Storage)**

* \[ \] DB: Create message table (cold storage).  
* \[ \] BE: POST /api/reservations/:id/messages (Participants only):  
  * \[ \] BE: Add validation (content length, reservation active).  
  * \[ \] BE: Write message to PostgreSQL message table.  
  * \[ \] BE: Push message to Redis list/set (e.g., chat:{reservation\_id}) (hot storage).  
  * \[ \] BE: Set TTL on Redis key (e.g., 7 days).  
  * \[ \] BE: Trigger real-time event (SSE/WebSocket) or email notification.  
* \[ \] BE: GET /api/reservations/:id/messages (Participants only):  
  * \[ \] BE: Add pagination (e.g., ?before\_timestamp=...).  
  * \[ \] BE: If no pagination, fetch latest 10 messages from Redis (hot storage).  
  * \[ \] BE: If Redis miss (or empty), fetch latest 10 from PostgreSQL (cold storage).  
  * \[ \] BE: If paginating, fetch next page (e.g., 20 messages) from PostgreSQL.  
* \[ \] FE: Add chat component to /reservations/:id page.  
* \[ \] FE: On load, call GET /messages to get initial 10\.  
* \[ \] FE: Implement "on scroll to top" detection in chat window.  
* \[ \] FE: On scroll, call GET /messages?before\_timestamp=... and prepend messages.  
* \[ \] FE: Add simple polling (e.g., every 10s) or SSE/WebSocket connection.  
* \[ \] FE: Build message input box.

**FR-016: Notificaciones Transaccionales**

* \[ \] BE: Set up AWS SES SDK and email templates.  
* \[ \] BE: Integrate email sending logic into key events:  
  * FR-001: Email verification.  
  * FR-012: Reservation confirmed (to contractor).  
  * FR-012: Payment successful (receipt to client).  
  * FR-014: Reservation status change (to client).  
  * FR-015: New message (if user offline).  
  * FR-018: Payout sent (to contractor).  
* \[ \] FE: Create responsive HTML email templates.

### **Sprint 6: Calificaciones y Liquidación**

**FR-017: Sistema de Calificaciones**

* \[ \] DB: Create review table (linked to reservation, client, contractor).  
* \[ \] DB: Add UNIQUE constraint on reservation\_id.  
* \[ \] DB: Add rating\_avg to contractor\_profile.  
* \[ \] BE: Create POST /api/reviews (Client owner only).  
* \[ \] BE: Add validation (stars 1-5, text 0-500, reservation COMPLETED).  
* \[ \] BE: After save, trigger background job to recalculate contractor\_profile.rating\_avg.  
* \[ \] BE: Send notification to contractor.  
* \[ \] FE: On /reservations/:id page, if COMPLETED and no review, show "Leave Review" form.  
* \[ \] FE: Add review display to contractor profile and service detail pages.

**FR-018: Liquidación al Contratista**

* \[ \] BE: Implement Stripe Connect Express onboarding flow (FR-3.4.1).  
* \[ \] BE: Create logic to check if contractor has a valid Stripe account.  
* \[ \] BE: Create cron job (or use job queue) to check for reservations COMPLETED \> 24h ago with no dispute.  
* \[ \] BE: In job: Calculate monto\_neto (see FR-019).  
* \[ \] BE: In job: Create Stripe Transfer to contractor\_stripe\_account\_id.  
* \[ \] BE: In job: Create payment record (type: LIQUIDACION, status: SUCCEEDED).  
* \[ \] BE: In job: Send "Payout Sent" email to contractor.  
* \[ \] BE: Add webhook handlers for transfer.created, payout.paid.

**FR-019: Cálculo de Comisiones**

* \[ \] BE: Create a dedicated, testable PricingService.  
* \[ \] BE: Implement calculatePrices(service, address) function.  
* \[ \] BE: Ensure all pricing logic (B, B', P, anticipo, liquidacion\_bruta, comision, liquidacion\_neta) is in this service.  
* \[ \] BE: Store all calculated amounts in the reservation table for auditing.  
* \[ \] BE: Write extensive unit tests for this service with all scenarios (in-coverage, out-of-coverage).

### **Sprint 7: Panel de Administración**

**FR-020: Moderación de Reseñas**

* \[ \] BE: Add status ('ACTIVE', 'REMOVED\_BY\_ADMIN') and removed\_reason to review table.  
* \[ \] BE: Create PATCH /api/admin/reviews/:id/remove (Admin only).  
* \[ \] BE: In handler, set status, save reason, and log to admin\_audit\_log.  
* \[ \] BE: Trigger recalculation of contractor's rating\_avg.  
* \[ \] BE: Modify GET endpoints to filter out REMOVED\_BY\_ADMIN reviews.  
* \[ \] FE: Create /admin/reviews page.  
* \[ \] FE: Add "Remove" button to each review.

**FR-021: Gestión de Usuarios**

* \[ \] BE: Add blocked: true/false and block\_reason to user table.  
* \[ \] BE: Create PATCH /api/admin/users/:id/block (Admin only).  
* \[ \] BE: In handler, set blocked: true, save reason, log to admin\_audit\_log.  
* \[ \] BE: Add trigger to set service.active \= false for all services by this user.  
* \[ \] BE: Modify POST /auth/login to reject blocked users.  
* \[ \] FE: Create /admin/users page.  
* \[ \] FE: Add "Block" button to each user.

**FR-022: Resolución de Disputas**

* \[ \] DB: Create dispute table (linked to reservation).  
* \[ \] BE: Create POST /api/reservations/:id/dispute (Participants only).  
* \[ \] BE: Create PATCH /api/admin/disputes/:id/resolve (Admin only).  
* \[ \] BE: In handler:  
  * If UPHOLD\_CLIENT: Process Stripe Refund for payment\_intent\_id.  
  * If UPHOLD\_CONTRACTOR: Trigger FR-018 (liquidación) immediately.  
* \[ \] BE: Log to admin\_audit\_log and notify both parties.  
* \[ \] FE: Add "Open Dispute" button to /reservations/:id page.  
* \[ \] FE: Create /admin/disputes page to list and resolve open disputes.

**FR-023: Dashboard de Administración**

* \[ \] BE: Create GET /api/admin/dashboard (Admin only).  
* \[ \] BE: Implement aggregate queries to calculate all metrics (users, services, reservations by  
  status, GMV, etc.).  
* \[ \] BE: (Optional) Cache dashboard results for 1 hour.  
* \[ \] FE: Create /admin/dashboard page.  
* \[ \] FE: Add stat cards and simple charts to display dashboard data.

### **Observability Tasks (NFR)**

* \[ \] BE: Implement X-Request-ID middleware to add/pass trace IDs.  
* \[ \] BE: Implement structured JSON logging (e.g., Pino) to include trace IDs.  
* \[ \] Infra: Configure CloudWatch agent on EC2 to ingest structured logs.  
* \[ \] BE: Create CloudWatchMetricsService wrapper.  
* \[ \] BE: Add custom metrics for key actions (e.g., putMetricData for user.register, booking.complete, search.perform).  
* \[ \] Infra: Create CloudWatch Alarms for NFRs (P95 \> 1.2s, Error Rate \> 2%, DB CPU \> 80%).  
* \[ \] Infra: Create CloudWatch Dashboard for business KPIs (New Users, GMV, Bookings) and tech KPIs (Latency, Errors).