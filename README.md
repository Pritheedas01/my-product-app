# 🛍️ Product Catalog with Shopping Cart (Next.js)

A modern e-commerce application built with **Next.js 16**, **React 19**, and **Tailwind CSS** using the **DummyJSON API**.

---

## ✨ Features

✅ **Product List** - Browse products in a responsive 5-column grid  
✅ **Product Details** - View full product information with images and description  
✅ **Shopping Cart** - Add/remove items, manage quantities, persistent storage with localStorage  
✅ **Cart Persistence** - Cart survives page reloads  
✅ **Responsive Design** - Mobile, tablet, and desktop optimized  
✅ **Dynamic UI** - Colorful product cards with smooth animations  

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+

### Installation & Run

```bash
# Clone the repository
git clone <repo-url>
cd my-product-app

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser at http://localhost:3000
```

---

## 📦 Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

---

## 🛠️ Tech Stack

| Tech | Purpose |
|------|---------|
| Next.js 16 | React framework |
| React 19 | UI library |
| Tailwind CSS | Styling |
| Context API | State management |
| localStorage | Cart persistence |
| DummyJSON API | Product data |

---

## 📦 Dependencies

### Production Dependencies
- **next** (16.2.3) - React framework with built-in routing and optimization
  ```bash
  npm install next@16.2.3
  ```
- **react** (19.2.4) - JavaScript library for building user interfaces
  ```bash
  npm install react@19.2.4
  ```
- **react-dom** (19.2.4) - React package for working with the DOM
  ```bash
  npm install react-dom@19.2.4
  ```

### Development Dependencies
- **@tailwindcss/postcss** (^4) - Tailwind CSS PostCSS plugin for styling
- **babel-plugin-react-compiler** (1.0.0) - React compiler for optimizations
- **eslint** (^9) - JavaScript linter for code quality
- **eslint-config-next** (16.2.3) - ESLint configuration for Next.js
- **tailwindcss** (^4) - Utility-first CSS framework

---

## 📁 Project Structure

```
app/
├── page.js                    # Product list
├── layout.js                  # Root layout
├── Product_Page/[id]/page.js  # Product detail
├── Cart_Page/page.js          # Shopping cart
├── components/
│   ├── ProductCard.js
│   └── Navbar.js
└── context/
    └── CartContext.js
```

---

## 🎯 Pages

| Route | Description |
|-------|-------------|
| `/` | Browse products from API |
| `/Product_Page/[id]` | Product details & add to cart |
| `/Cart_Page` | Manage cart items |

---

## 💡 How It Works

1. Products fetched from `https://dummyjson.com/products`
2. Click product → navigate to `/Product_Page/[id]`
3. Add to cart → stored in localStorage via Context API
4. Cart persists across page reloads
5. Navbar shows real-time cart count

---

## 💾 Cart Storage

Cart saved in browser localStorage with structure:
```javascript
{
  id, title, price, thumbnail, quantity
}
```

---

## ✅ Requirements Met

- [x] Product list fetches from API
- [x] Product detail page with full info
- [x] Add to cart functionality
- [x] Persistent cart using localStorage
- [x] Real-time cart count
- [x] Clean, modular code
- [x] Responsive design
- [x] Modern UI

---

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px (5 columns)

---

## 🚀 Production Build

```bash
npm run build
npm start
```

Deploy to Vercel:
```bash
npm i -g vercel
vercel
```

---

**Status:** ✅ Production Ready  
**Last Updated:** April 2026
# 🛍️ Product Catalog with Shopping Cart (Next.js)

A modern, responsive e-commerce web application built using **Next.js, React, and Tailwind CSS**.  
It uses the **DummyJSON API** to display products and includes a fully functional shopping cart with persistent storage.

---

## 🚀 Live Features

### 🛒 Product System
- Fetch products from DummyJSON API
- Product listing page with responsive grid layout
- Product detail page with full information
- Product image, title, description, price, rating, and stock status

### 🛍️ Shopping Cart
- Add products to cart
- Increase / decrease quantity
- Remove items from cart
- Real-time cart count in navbar
- Persistent cart using `localStorage`

### 💳 Cart Page
- Clean cart UI with product list
- Order summary section
- Subtotal, shipping, tax, and total calculation
- Checkout button UI

### 🎨 UI/UX Design
- Fully responsive design (mobile, tablet, desktop)
- Tailwind CSS styling
- Smooth hover effects and transitions
- Modern e-commerce layout

---

## 🧠 Tech Stack

- ⚡ Next.js (App Router)
- ⚛️ React 19
- 🎨 Tailwind CSS
- 🧠 Context API (State Management)
- 🌐 DummyJSON API
- 💾 localStorage (Persistence)

---

## 📁 Project Structure
