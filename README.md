# Easy Shop - Online Cloth Store

## Project Description

Easy Shop is a modern online clothing store built with **Next.js 15** and **MongoDB**.
It allows users to register, login, browse products, and add new products (admin functionality).
Supports **client-side authentication** with NextAuth and responsive design with TailwindCSS.

---

## Features

* User authentication (register, login, Google login)
* Product listing with categories (T-Shirts, Jeans, Suits)
* Add new products (for authenticated users)
* Dark/Light theme toggle
* Responsive design for mobile and desktop
* Success/error messages on actions

---

## Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/easy-shop.git
cd easy-shop
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Create a `.env` file in the root directory:

```env
NEXT_PUBLIC_MONGODB_URI=<Your MongoDB Connection URI>
DB_NAME=<Your Database Name>
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<A secure secret string>
GOOGLE_CLIENT_ID=<Your Google OAuth Client ID>
GOOGLE_CLIENT_SECRET=<Your Google OAuth Client Secret>
```

### 4. Run the development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## Route Summary

### Public Routes

| Route           | Method   | Description         |
| --------------- | -------- | ------------------- |
| `/`             | GET      | Home page           |
| `/products`     | GET      | List all products   |
| `/products/:id` | GET      | Product detail page |
| `/login`        | GET/POST | Login page          |
| `/register`     | GET/POST | Registration page   |
| `/about`        | GET      | About page          |
| `/contact`      | GET      | Contact page        |

### Protected Routes

| Route                    | Method   | Description                           |
| ------------------------ | -------- | ------------------------------------- |
| `/dashboard/add-product` | GET/POST | Add new product (authenticated users) |

### API Routes

| Route           | Method  | Description                    |
| --------------- | ------- | ------------------------------ |
| `/api/products` | POST    | Add a new product              |
| `/api/auth/...` | Various | NextAuth authentication routes |


---

## Tech Stack

* **Frontend:** Next.js 15, React, TailwindCSS
* **Backend:** Next.js App Router API, Node.js
* **Database:** MongoDB
* **Authentication:** NextAuth.js

---

## Notes

* Ensure your MongoDB database is running and accessible via URI.
* This project uses **FormData** for adding products. For file uploads, integrate `imgbb` or another storage service.
* Dark/Light mode toggle is available in the navbar.
* Admin users can manage products via protected routes.

---

## License

MIT License
