# Yuqi - Modern E-Commerce Platform

A full-stack e-commerce application with a sleek black & white design, inspired by premium fashion websites.

![Yuqi](https://img.shields.io/badge/Status-Complete-success)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)

https://github.com/user-attachments/assets/ece5fa62-a529-4e5c-b67a-92823ab81663
## 🚀 Features

- **15 Premium Products** - Clothing, footwear, and accessories
- **Modern UI/UX** - Clean black & white design with GSAP animations
- **Shopping Cart** - Full cart management (add, update, remove)
- **Checkout System** - Complete order processing with receipt
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Real-time Search** - Instant product filtering
- **Hero Section** - Animated landing with brand logos (Versace, Zara, Gucci, Prada, Calvin Klein)
- **Newsletter Signup** - Email subscription feature
- **Lazy Loading** - Optimized image loading
- **Skeleton Screens** - Professional loading states

## 🛠️ Tech Stack

### Backend
- Node.js + Express.js
- SQLite with Sequelize ORM
- RESTful API
- CORS enabled

### Frontend
- React 18 with Hooks
- Vite (Fast build tool)
- Tailwind CSS
- React Router
- Axios
- GSAP + ScrollTrigger

## 📁 Project Structure

```
yuqi/
├── vibe-cart-backend/     # Backend API
│   ├── src/
│   │   ├── controllers/   # Business logic
│   │   ├── models/        # Database models
│   │   ├── routes/        # API routes
│   │   ├── db.js         # Database config
│   │   ├── seed.js       # Database seeding
│   │   └── server.js     # Express server
│   └── package.json
│
└── vibe-cart-frontend/    # React Frontend
    ├── src/
    │   ├── components/    # UI components
    │   ├── pages/         # Route pages
    │   ├── context/       # State management
    │   ├── services/      # API calls
    │   └── App.jsx
    └── package.json
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Shirshak-dugtal/yuqi-.git
cd yuqi-
```

2. **Install Backend Dependencies**
```bash
cd vibe-cart-backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../vibe-cart-frontend
npm install
```

### Running the Application

1. **Start Backend Server** (Terminal 1)
```bash
cd vibe-cart-backend
npm run dev
```
Backend runs on `http://localhost:5000`

2. **Start Frontend Development Server** (Terminal 2)
```bash
cd vibe-cart-frontend
npm run dev
```
Frontend runs on `http://localhost:5173` or `http://localhost:5174`

3. **Access the Application**
Open your browser and navigate to `http://localhost:5173`

## 🗄️ Database

The project uses SQLite for data storage. The database is automatically seeded with 15 products on first run.

**Manual Seeding:**
```bash
cd vibe-cart-backend
node src/seed.js
```

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products

### Cart
- `GET /api/cart` - Get cart items
- `POST /api/cart` - Add item (body: `{productId, quantity}`)
- `PATCH /api/cart/:id` - Update quantity (body: `{quantity}`)
- `DELETE /api/cart/:id` - Remove item
- `POST /api/checkout` - Process order

- **Accessories:** ₹3,749 - ₹12,499

## 🎨 Design Features

- **Color Scheme:** Black & White minimalist design
- **Fonts:** Inter (body) + Playfair Display (headings)
- **Animations:** GSAP scroll-triggered effects
- **Grid Layout:** Responsive 1-4 column product grid
- **Pagination:** 12 products per page

#

### Backend (.env)
```
PORT=5000
```


**Shirshak Dugtal**
- GitHub: [@Shirshak-dugtal](https://github.com/Shirshak-dugtal)


