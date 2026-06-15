# ZepraWeb

ZepraWeb is the official web platform and community hub for **ZepraBrowser**, an open-source, privacy-focused browser built by [Ketivee AI](https://ketivee.com).

This platform serves as the central hub for:
- **ZepraBrowser Documentation** (AI Engine, Multi-Search Engine integrations, Privacy architecture)
- **Open Source Community** discussions and feature requests
- **Sponsorship & Support** (Razorpay, PayPal, Direct Bank Transfer)

## Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: Tailwind CSS, Framer Motion, Glassmorphism UI
- **Database**: Dual-database architecture
  - **PostgreSQL**: User profiles, community discussions, and relational records.
  - **MongoDB**: Secure sponsorship and donation tracking.
- **Payment Gateways**: Razorpay, PayPal (Server-side capture and verification)

## Prerequisites

Before running the project, ensure you have the following installed:
- Node.js 18+
- PostgreSQL
- MongoDB
- Git

## Environment Variables

Copy the `.env.local.example` or set the following variables in a `.env` file at the root of the project:

```env
# Database Connections
DATABASE_URL=postgres://user:pass@host:5432/db_name?sslmode=require
MONGODB_URI=mongodb+srv://...

# Authentication & SSO
NEXT_PUBLIC_AUTH_URL=http://localhost:7951/login
NEXT_PUBLIC_ACCOUNT_URL=http://localhost:8956

# Razorpay Integration
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# PayPal Integration
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_SECRET_KEY=your_paypal_secret

# Email Configuration (Contact Form)
CONTACT_EMAIL=info@ketivee.com
```

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ketivee/zepraweb.git
   cd zepraweb
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Access the application:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Security Overview

This application implements rigorous security standards:
- **Zero-Trust Payments**: Frontend payment signals are ignored. All transactions are cryptographically verified via HMAC SHA256 (Razorpay) or direct backend capture (PayPal) before being recorded.
- **SQL / NoSQL Injection Protection**: Strict parameterized queries (`pg`) and Object-Document Mapping (`mongoose`).
- **Cross-Site Scripting (XSS) Prevention**: All user input routed through email or rendered via HTML is strictly sanitized using custom HTML encoding.

## Architecture

ZepraWeb follows a strict minimalist and performance-first architecture:
- Server Actions and Route Handlers are used for all database mutations.
- The UI leverages native CSS variables and Tailwind utility classes to achieve premium aesthetics without heavy component libraries.
- The application interfaces closely with Ketivee AI's single-sign-on (SSO) architecture.

## License

ZepraBrowser and ZepraWeb are Open Source. Refer to the root `LICENSE` file for details.
