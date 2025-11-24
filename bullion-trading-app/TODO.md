# Bullion Trading App - TODO List

## Backend
- [ ] **Investments & Transactions**
    - [ ] Implement `InvestmentsService` (CRUD for user investments).
    - [ ] Implement `TransactionsService` (Record buy/sell operations).
    - [ ] Implement `buy` and `sell` logic ensuring atomic transactions (update balance + create transaction + update investment).
- [ ] **Payments**
    - [ ] Replace simulated `processPayment` with real payment gateway integration (e.g., Stripe/Razorpay) if needed.
    - [ ] Add webhook handling for payment status updates.
- [ ] **Metal Rates**
    - [ ] Add caching for metal rates to avoid hitting API limits (currently fetches live).
    - [ ] Implement historical rate fetching if needed for charts.
- [ ] **Auth**
    - [ ] Add email verification (Nodemailer module exists but need to check usage).
    - [ ] Implement password reset flow.
- [ ] **Validation & Error Handling**
    - [ ] Add global exception filters.
    - [ ] Enhance DTO validation.

## Frontend (Next.js)
- [ ] **Routing & Pages**
    - [ ] Create `/login` page and integrate `Login` component.
    - [ ] Create `/signup` page and integrate `Signup` component.
    - [ ] Create `/dashboard` page and integrate `Dashboard` component.
    - [ ] Create `/market` page for viewing live rates.
    - [ ] Create `/portfolio` page for user investments.
- [ ] **API Integration**
    - [ ] Set up Axios interceptors for JWT token handling.
    - [ ] Connect Auth components to Backend Auth API.
    - [ ] Connect Dashboard to User/Balance API.
    - [ ] Connect Market to Metal Rates API.
- [ ] **State Management**
    - [ ] Verify Zustand store setup for User and Rates.
    - [ ] Persist auth state on refresh.
- [ ] **UI/UX**
    - [ ] Implement responsive navigation bar (Sidebar/Topnav).
    - [ ] Add loading states and error toasts.
    - [ ] Ensure Dark Mode works consistent across all pages.

## General
- [ ] **Documentation**
    - [ ] Create API documentation (Swagger/OpenAPI).
    - [ ] Update README with setup instructions.
- [ ] **Testing**
    - [ ] Write unit tests for critical backend services (Payments, Investments).
    - [ ] Write E2E tests for critical flows (Signup -> Deposit -> Buy).
