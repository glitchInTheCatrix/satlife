# Bullion Trading Platform

This is a full-stack application for a gold and silver bullion buying site.

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Nest.js
- **Database**: Neon (PostgreSQL)
- **ORM**: Prisma
- **Authentication**: Passport.js (Local + JWT)
- **Payments**: Stripe
- **Email**: SMTP
- **Excel Export**: exceljs
- **Deployment**: Render

## Project Structure

This project is a monorepo with the following structure:

- `/frontend`: The React + Vite client application.
- `/backend`: The Nest.js server application.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm, yarn, or pnpm
- PostgreSQL client

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd bullion-trading-platform
    ```

2.  **Install backend dependencies:**

    ```bash
    cd backend
    npm install
    ```

3.  **Install frontend dependencies:**
    ```bash
    cd ../frontend
    npm install
    ```

### Running the Application

1.  **Start the backend server:**

    ```bash
    cd backend
    npm run start:dev
    ```

2.  **Start the frontend development server:**
    ```bash
    cd ../frontend
    npm run dev
    ```
