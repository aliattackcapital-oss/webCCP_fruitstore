# Fruit mStore

A lightweight, modular MERN e-commerce application for selling fruits.

## Tech Stack

- **Backend**: Node.js, Express, MongoDB (Mongoose)
- **Frontend**: React (Vite), Tailwind CSS
- **Authentication**: JWT

## Project Structure

```
WebCCP/
├── server/          # Backend API
│   ├── config/      # Database configuration
│   ├── controllers/ # Route controllers
│   ├── middleware/  # Auth & admin middleware
│   ├── models/      # Mongoose models
│   ├── routes/      # API routes
│   ├── server.js    # Entry point
│   └── seed.js      # Database seed script
└── client/          # Frontend React app
    └── src/
        ├── components/  # Reusable components
        ├── contexts/    # React contexts
        ├── pages/       # Page components
        └── App.jsx      # Main app component
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```env
MONGO_URI=mongodb://localhost:27017/fruitstore
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

4. Run the seed script to populate initial data:
```bash
npm run seed
```

This will create:
- 1 Admin user: `admin@fruitstore.com` / `admin123`
- 1 Customer user: `customer@example.com` / `customer123`
- 5 Fruit products

5. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The client will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all available products (public)
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Place order (authenticated)
- `GET /api/orders/my-orders` - Get user's orders (authenticated)

## Features

- User authentication (JWT)
- Product catalogue
- Shopping cart
- Order placement
- Admin panel for product management
- Protected routes
- Responsive design with Tailwind CSS

## Default Credentials

**Admin:**
- Email: `admin@fruitstore.com`
- Password: `admin123`

**Customer:**
- Email: `customer@example.com`
- Password: `customer123`

