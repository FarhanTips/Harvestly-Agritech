# 🌱 Harvestly — Farm-to-Home Marketplace

**Connecting Farmers Directly with Buyers Through Smart Harvest Pre-Ordering.**

Harvestly is a full-stack agricultural marketplace designed to bridge the gap between local farmers and consumers. It enables verified farmers to showcase upcoming harvests, receive pre-orders, and sell their produce directly to buyers without relying on multiple intermediaries.

Through a transparent pre-ordering system, buyers can discover fresh, traceable agricultural products, reserve their desired quantities, and make secure online payments before harvest.

Harvestly aims to empower local farmers with better market access while providing buyers with fresh produce at fair and transparent prices.

---

## ✨ Key Features

### 🛒 Marketplace & Harvest Discovery
- Browse available harvest batches with detailed product information.
- Search, filter, and sort batches by crop category, district, and price.
- View harvest dates, available quantities, pricing, and farm information.
- Explore individual batch details before placing an order.

### 📦 Pre-Order & Order Management
- Place pre-orders directly from verified farmers.
- Dynamic order price calculation based on quantity and delivery charges.
- Track order progress from confirmation to delivery.
- Manage available harvest quantities after successful payments.

### 💳 Payment Integration
- Integrated SSLCommerz payment gateway.
- Support for secure online checkout.
- Server-side payment validation.
- Transaction history with payment status tracking.
- Separate success, failure, and cancellation handling.

### 👥 Role-Based Dashboards

**Buyer**
- View order statistics and purchasing history.
- Manage pre-orders and track their statuses.
- Access payment history.

**Operator (Farmer)**
- Manage harvest batches and product availability.
- Monitor orders placed against individual batches.
- Update batch fulfilment statuses.
- View sales, revenue, and harvest statistics.

**Administrator**
- Manage crop categories and crop information.
- Verify and manage operator accounts.
- Monitor all users, batches, and transactions.
- View platform-wide statistics and analytics.

### 🤖 AI-Powered Assistant
- Integrated Google Gemini-powered assistant.
- Provides assistance with Harvestly-related questions.
- Backend-managed AI requests to protect API credentials.

### 🔐 Authentication & Authorization
- Email and password authentication.
- Google OAuth authentication.
- Role-based access control.
- Protected dashboard routes.
- Operator verification before enabling batch creation.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend Framework | Next.js 16, React 19 |
| Programming Language | TypeScript, JavaScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Authentication | Better Auth |
| Backend Framework | Node.js, Express 5 |
| Database | MongoDB |
| Token Management | JOSE (JWT) |
| Payment Gateway | SSLCommerz |
| AI Integration | Google Gemini |
| Image Hosting | ImgBB |
| Package Management | npm |

---

## 🏗️ Project Architecture

Harvestly follows a separate frontend and backend architecture. The frontend is responsible for rendering the user interface, authentication, and client-side interactions, while the backend provides RESTful APIs, business logic, database operations, payment processing, and AI integration.

```text
Harvestly/
│
├── README.md
│
├── harvestly-frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   ├── (dashboard)/
│   │   │   │   ├── admin/
│   │   │   │   ├── operator/
│   │   │   │   ├── user/
│   │   │   │   ├── profile/
│   │   │   │   └── chat/
│   │   │   ├── browseBatches/
│   │   │   ├── api/auth/
│   │   │   ├── about/
│   │   │   ├── success/
│   │   │   ├── failure/
│   │   │   ├── cancel/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── shared/
│   │   │   └── ui/
│   │   │
│   │   ├── hooks/
│   │   │
│   │   └── lib/
│   │       ├── actions/
│   │       ├── api/
│   │       ├── core/
│   │       ├── types/
│   │       ├── auth.ts
│   │       └── auth-client.ts
│   │
│   └── package.json
│
└── harvestly-backend/
    ├── src/
    │   ├── config/
    │   ├── routes/
    │   ├── modules/
    │   │   ├── batches/
    │   │   ├── chats/
    │   │   ├── crops/
    │   │   ├── orders/
    │   │   ├── payments/
    │   │   ├── users/
    │   │   └── viewstats/
    │   │
    │   ├── app.js
    │   └── server.js
    │
    └── package.json
```

### Frontend Architecture

The frontend uses the Next.js App Router and organizes application functionality into route-based and reusable modules.

- **App Router:** Handles public pages, authentication pages, payment result pages, and protected dashboards.
- **Dashboard Modules:** Separate interfaces for buyers, operators, and administrators.
- **Shared Components:** Reusable navigation, footer, batch cards, and UI components.
- **Actions:** Encapsulate frontend operations that communicate with the backend.
- **API Layer:** Organizes backend API requests by feature.
- **Core:** Contains shared server-side utilities and authentication-related logic.
- **Types:** Centralizes TypeScript interfaces and data structures.

### Backend Architecture

The backend follows a feature-based **Modular Architecture**, keeping business logic separated by application domain.

Each major module maintains its own responsibilities through:

- **Routes:** Define API endpoints.
- **Controllers:** Handle incoming requests and outgoing responses.
- **Services:** Contain business logic and database operations.
- **Models:** Define MongoDB data structures where applicable.

The backend also includes shared configuration and middleware for database connectivity, JWT verification, and account authorization.

---

## 🗄️ Database Design

Harvestly uses MongoDB to manage its application data.

The primary application collections are:

| Collection | Responsibility |
|---|---|
| `users` | User profiles, roles, and operator verification |
| `crops` | Agricultural crop catalog |
| `batches` | Upcoming harvest information and availability |
| `orders` | Buyer pre-orders and fulfilment information |
| `payments` | Payment transactions and payment history |

Better Auth also manages its authentication-related collections.

### Core Data Relationships

- One crop can have multiple harvest batches.
- One operator can manage multiple batches.
- One batch can have multiple buyer orders.
- One buyer can place multiple orders.
- Orders are associated with their payment transaction records.

---

## 🔄 Core Application Workflow

1. **Registration:** Buyers and operators create their accounts through the authentication system.
2. **Operator Verification:** Administrators verify operator accounts before allowing them to create harvest batches.
3. **Crop Management:** Administrators maintain the available crop catalog.
4. **Batch Creation:** Verified operators publish upcoming harvest batches with pricing, quantity, and harvest information.
5. **Pre-Ordering:** Buyers browse available batches and reserve their desired quantities.
6. **Payment:** Buyers complete checkout through the SSLCommerz payment gateway.
7. **Payment Validation:** The backend validates successful transactions before confirming orders and updating batch availability.
8. **Order Fulfilment:** Operators manage harvest and delivery progress.
9. **Analytics:** Dashboard statistics provide insights into purchases, sales, transactions, and platform activity.

---

## 🔌 API Overview

**Base URL:** `/api/v1`

| Endpoint | Description |
|---|---|
| `/crops` | Crop catalog management |
| `/batches` | Harvest batch operations |
| `/orders` | Pre-order and order management |
| `/payments` | Payment processing and transaction history |
| `/users` | User management and operator verification |
| `/chats` | AI assistant interactions |
| `/stats` | Dashboard statistics and analytics |

---

## 🚀 Getting Started

### Prerequisites

Make sure the following are installed and available:

- Node.js
- npm
- MongoDB database
- SSLCommerz sandbox credentials
- Google Gemini API key
- ImgBB API key

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Harvestly
```

### 2. Configure the Backend

```bash
cd harvestly-backend
npm install
npm run dev
```

Backend server:

`http://localhost:5000`

### 3. Configure the Frontend

Open a separate terminal:

```bash
cd harvestly-frontend
npm install
npm run dev
```

Frontend application:

`http://localhost:3000`

---

## 🔑 Environment Variables

Create the required environment files before running the applications.

### Backend — `harvestly-backend/.env`

```env
MONGODB_URL=

FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:5000

SSL_COMMERZ_STORE_ID=
SSL_COMMERZ_STORE_PASS=
SSL_COMMERZ_STORE_IS_LIVE=false

GEMINI_API_KEY=
GEMINI_AI_MODEL=
```

### Frontend — `harvestly-frontend/.env`

```env
MONGODB_URL=

BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=
```

**Security Guidelines:**
- Never commit environment files or expose private credentials.
- Keep the Gemini API key exclusively on the backend.
- Configure production URLs and trusted origins appropriately.
- Use environment variables for sensitive configuration.

---

## 🌐 Application Routes

| Section | Route |
|---|---|
| Home | `/` |
| Browse Batches | `/browseBatches` |
| Batch Details | `/browseBatches/[id]` |
| About | `/about` |
| Sign In | `/sign-in` |
| Sign Up | `/sign-up` |
| Buyer Dashboard | `/user` |
| Operator Dashboard | `/operator` |
| Admin Dashboard | `/admin` |
| AI Assistant | `/chat` |
| Profile | `/profile` |
| Payment Success | `/success` |
| Payment Failure | `/failure` |
| Payment Cancellation | `/cancel` |
| Unauthorized Access | `/unauthorized` |

*Dashboard routes are protected and accessible according to the user's assigned role.*

---

## 🔒 Security & Payment Handling

Harvestly incorporates several security measures into its application workflow:

- Protected dashboard routes and role-based authorization.
- Server-side verification of user permissions.
- JWT-based authentication between the frontend and backend.
- Server-side calculation of order amounts.
- SSLCommerz transaction validation before confirming successful payments.
- Environment-based management of sensitive credentials.

---

## 🚀 Future Improvements

Potential areas for future development include:

- Real-time order and payment notifications.
- Advanced farmer and buyer analytics.
- Delivery tracking and logistics integration.
- Enhanced AI-powered crop and harvest recommendations.
- Additional payment methods and production payment support.

---

## 👨‍💻 Project

**Harvestly** is a full-stack project focused on improving agricultural commerce through direct farmer-to-buyer connections, transparent pre-ordering, and digital payment integration.

**Harvestly — From Our Soil to Your Home**# 🌱 Harvestly — Farm-to-Home Marketplace

**Connecting Farmers Directly with Buyers Through Smart Harvest Pre-Ordering.**

Harvestly is a full-stack agricultural marketplace designed to bridge the gap between local farmers and consumers. It enables verified farmers to showcase upcoming harvests, receive pre-orders, and sell their produce directly to buyers without relying on multiple intermediaries.

Through a transparent pre-ordering system, buyers can discover fresh, traceable agricultural products, reserve their desired quantities, and make secure online payments before harvest.

Harvestly aims to empower local farmers with better market access while providing buyers with fresh produce at fair and transparent prices.

---

## ✨ Key Features

### 🛒 Marketplace & Harvest Discovery
- Browse available harvest batches with detailed product information.
- Search, filter, and sort batches by crop category, district, and price.
- View harvest dates, available quantities, pricing, and farm information.
- Explore individual batch details before placing an order.

### 📦 Pre-Order & Order Management
- Place pre-orders directly from verified farmers.
- Dynamic order price calculation based on quantity and delivery charges.
- Track order progress from confirmation to delivery.
- Manage available harvest quantities after successful payments.

### 💳 Payment Integration
- Integrated SSLCommerz payment gateway.
- Support for secure online checkout.
- Server-side payment validation.
- Transaction history with payment status tracking.
- Separate success, failure, and cancellation handling.

### 👥 Role-Based Dashboards

**Buyer**
- View order statistics and purchasing history.
- Manage pre-orders and track their statuses.
- Access payment history.

**Operator (Farmer)**
- Manage harvest batches and product availability.
- Monitor orders placed against individual batches.
- Update batch fulfilment statuses.
- View sales, revenue, and harvest statistics.

**Administrator**
- Manage crop categories and crop information.
- Verify and manage operator accounts.
- Monitor all users, batches, and transactions.
- View platform-wide statistics and analytics.

### 🤖 AI-Powered Assistant
- Integrated Google Gemini-powered assistant.
- Provides assistance with Harvestly-related questions.
- Backend-managed AI requests to protect API credentials.

### 🔐 Authentication & Authorization
- Email and password authentication.
- Google OAuth authentication.
- Role-based access control.
- Protected dashboard routes.
- Operator verification before enabling batch creation.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend Framework | Next.js 16, React 19 |
| Programming Language | TypeScript, JavaScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Authentication | Better Auth |
| Backend Framework | Node.js, Express 5 |
| Database | MongoDB |
| Token Management | JOSE (JWT) |
| Payment Gateway | SSLCommerz |
| AI Integration | Google Gemini |
| Image Hosting | ImgBB |
| Package Management | npm |

---

## 🏗️ Project Architecture

Harvestly follows a separate frontend and backend architecture. The frontend is responsible for rendering the user interface, authentication, and client-side interactions, while the backend provides RESTful APIs, business logic, database operations, payment processing, and AI integration.

```text
Harvestly/
│
├── README.md
│
├── harvestly-frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   ├── (dashboard)/
│   │   │   │   ├── admin/
│   │   │   │   ├── operator/
│   │   │   │   ├── user/
│   │   │   │   ├── profile/
│   │   │   │   └── chat/
│   │   │   ├── browseBatches/
│   │   │   ├── api/auth/
│   │   │   ├── about/
│   │   │   ├── success/
│   │   │   ├── failure/
│   │   │   ├── cancel/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── shared/
│   │   │   └── ui/
│   │   │
│   │   ├── hooks/
│   │   │
│   │   └── lib/
│   │       ├── actions/
│   │       ├── api/
│   │       ├── core/
│   │       ├── types/
│   │       ├── auth.ts
│   │       └── auth-client.ts
│   │
│   └── package.json
│
└── harvestly-backend/
    ├── src/
    │   ├── config/
    │   ├── routes/
    │   ├── modules/
    │   │   ├── batches/
    │   │   ├── chats/
    │   │   ├── crops/
    │   │   ├── orders/
    │   │   ├── payments/
    │   │   ├── users/
    │   │   └── viewstats/
    │   │
    │   ├── app.js
    │   └── server.js
    │
    └── package.json
```

### Frontend Architecture

The frontend uses the Next.js App Router and organizes application functionality into route-based and reusable modules.

- **App Router:** Handles public pages, authentication pages, payment result pages, and protected dashboards.
- **Dashboard Modules:** Separate interfaces for buyers, operators, and administrators.
- **Shared Components:** Reusable navigation, footer, batch cards, and UI components.
- **Actions:** Encapsulate frontend operations that communicate with the backend.
- **API Layer:** Organizes backend API requests by feature.
- **Core:** Contains shared server-side utilities and authentication-related logic.
- **Types:** Centralizes TypeScript interfaces and data structures.

### Backend Architecture

The backend follows a feature-based **Modular Architecture**, keeping business logic separated by application domain.

Each major module maintains its own responsibilities through:

- **Routes:** Define API endpoints.
- **Controllers:** Handle incoming requests and outgoing responses.
- **Services:** Contain business logic and database operations.
- **Models:** Define MongoDB data structures where applicable.

The backend also includes shared configuration and middleware for database connectivity, JWT verification, and account authorization.

---

## 🗄️ Database Design

Harvestly uses MongoDB to manage its application data.

The primary application collections are:

| Collection | Responsibility |
|---|---|
| `users` | User profiles, roles, and operator verification |
| `crops` | Agricultural crop catalog |
| `batches` | Upcoming harvest information and availability |
| `orders` | Buyer pre-orders and fulfilment information |
| `payments` | Payment transactions and payment history |

Better Auth also manages its authentication-related collections.

### Core Data Relationships

- One crop can have multiple harvest batches.
- One operator can manage multiple batches.
- One batch can have multiple buyer orders.
- One buyer can place multiple orders.
- Orders are associated with their payment transaction records.

---

## 🔄 Core Application Workflow

1. **Registration:** Buyers and operators create their accounts through the authentication system.
2. **Operator Verification:** Administrators verify operator accounts before allowing them to create harvest batches.
3. **Crop Management:** Administrators maintain the available crop catalog.
4. **Batch Creation:** Verified operators publish upcoming harvest batches with pricing, quantity, and harvest information.
5. **Pre-Ordering:** Buyers browse available batches and reserve their desired quantities.
6. **Payment:** Buyers complete checkout through the SSLCommerz payment gateway.
7. **Payment Validation:** The backend validates successful transactions before confirming orders and updating batch availability.
8. **Order Fulfilment:** Operators manage harvest and delivery progress.
9. **Analytics:** Dashboard statistics provide insights into purchases, sales, transactions, and platform activity.

---

## 🔌 API Overview

**Base URL:** `/api/v1`

| Endpoint | Description |
|---|---|
| `/crops` | Crop catalog management |
| `/batches` | Harvest batch operations |
| `/orders` | Pre-order and order management |
| `/payments` | Payment processing and transaction history |
| `/users` | User management and operator verification |
| `/chats` | AI assistant interactions |
| `/stats` | Dashboard statistics and analytics |

---

## 🚀 Getting Started

### Prerequisites

Make sure the following are installed and available:

- Node.js
- npm
- MongoDB database
- SSLCommerz sandbox credentials
- Google Gemini API key
- ImgBB API key

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Harvestly
```

### 2. Configure the Backend

```bash
cd harvestly-backend
npm install
npm run dev
```

Backend server:

`http://localhost:5000`

### 3. Configure the Frontend

Open a separate terminal:

```bash
cd harvestly-frontend
npm install
npm run dev
```

Frontend application:

`http://localhost:3000`

---

## 🔑 Environment Variables

Create the required environment files before running the applications.

### Backend — `harvestly-backend/.env`

```env
MONGODB_URL=

FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:5000

SSL_COMMERZ_STORE_ID=
SSL_COMMERZ_STORE_PASS=
SSL_COMMERZ_STORE_IS_LIVE=false

GEMINI_API_KEY=
GEMINI_AI_MODEL=
```

### Frontend — `harvestly-frontend/.env`

```env
MONGODB_URL=

BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=
```

**Security Guidelines:**
- Never commit environment files or expose private credentials.
- Keep the Gemini API key exclusively on the backend.
- Configure production URLs and trusted origins appropriately.
- Use environment variables for sensitive configuration.

---

## 🌐 Application Routes

| Section | Route |
|---|---|
| Home | `/` |
| Browse Batches | `/browseBatches` |
| Batch Details | `/browseBatches/[id]` |
| About | `/about` |
| Sign In | `/sign-in` |
| Sign Up | `/sign-up` |
| Buyer Dashboard | `/user` |
| Operator Dashboard | `/operator` |
| Admin Dashboard | `/admin` |
| AI Assistant | `/chat` |
| Profile | `/profile` |
| Payment Success | `/success` |
| Payment Failure | `/failure` |
| Payment Cancellation | `/cancel` |
| Unauthorized Access | `/unauthorized` |

*Dashboard routes are protected and accessible according to the user's assigned role.*

---

## 🔒 Security & Payment Handling

Harvestly incorporates several security measures into its application workflow:

- Protected dashboard routes and role-based authorization.
- Server-side verification of user permissions.
- JWT-based authentication between the frontend and backend.
- Server-side calculation of order amounts.
- SSLCommerz transaction validation before confirming successful payments.
- Environment-based management of sensitive credentials.

---

## 🚀 Future Improvements

Potential areas for future development include:

- Real-time order and payment notifications.
- Advanced farmer and buyer analytics.
- Delivery tracking and logistics integration.
- Enhanced AI-powered crop and harvest recommendations.
- Additional payment methods and production payment support.

---

## 👨‍💻 Project

**Harvestly** is a full-stack project focused on improving agricultural commerce through direct farmer-to-buyer connections, transparent pre-ordering, and digital payment integration.

**Harvestly — From Our Soil to Your Home**