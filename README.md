# 🍕 Chezious Food App

Pakistan's most loved food ordering experience — built with **React.js + Tailwind CSS**.

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 🧭 **Navbar with Dropdowns** | 6 category dropdowns (Pizza, Burgers, Pasta, Deals, Drinks, Desserts) with subcategories |
| 🎯 **Hero Banner** | Animated pizza, stats, floating badges, CTA buttons |
| 🎁 **Promo Strip** | Horizontally scrollable promotional banners |
| 🍽️ **8 Dish Cards** | Filterable by category with emoji, price, rating & add button |
| 🛒 **Dynamic Cart** | Full CRUD — add, increment, decrement, remove, clear |
| 💰 **Live Totals** | Subtotal, delivery fee, 5% tax, grand total — all reactive |
| 🔔 **Toast Notifications** | Feedback on every cart action |
| 📱 **Responsive** | Mobile hamburger menu, responsive grid |
| 🦶 **Footer** | Newsletter signup, social links, 4-column link grid |

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm start
```

Opens at **http://localhost:3000**

### 3. Build for production

```bash
npm run build
```

---

## 📁 Project Structure

```
chezious/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky nav + dropdown menus
│   │   ├── Hero.jsx          # Hero banner with animated pizza
│   │   ├── PromoStrip.jsx    # Horizontal promo cards
│   │   ├── MenuSection.jsx   # Filter tabs + dish grid
│   │   ├── DishCard.jsx      # Individual dish card
│   │   ├── CartSidebar.jsx   # Slide-in cart with CRUD
│   │   └── Footer.jsx        # 4-column footer
│   ├── context/
│   │   ├── CartContext.jsx   # Global cart state (useReducer)
│   │   └── ToastContext.jsx  # App-wide toast notifications
│   ├── data/
│   │   └── data.js           # All dishes, categories, promos
│   ├── App.jsx
│   ├── index.js
│   └── index.css             # Tailwind directives + custom CSS
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Red Brand | `#C8102E` | Primary CTA, tags, accents |
| Red Dark | `#9B0B22` | Hover states |
| Gold | `#F5A623` | Ratings, highlights |
| Chezdark | `#1A0A0A` | Navbar, footer background |
| Charcoal | `#2D1B1B` | Cards, secondary bg |
| Cream | `#FFF8F0` | Page background |

---

## 🛒 Cart State (useReducer)

Actions dispatched to the cart:

| Action | Effect |
|--------|--------|
| `ADD_ITEM` | Add dish or increment if exists |
| `REMOVE_ITEM` | Delete dish by id |
| `INCREMENT` | +1 quantity |
| `DECREMENT` | −1 quantity (removes at 0) |
| `CLEAR_CART` | Empty the cart |
| `OPEN_CART` / `CLOSE_CART` | Toggle sidebar |

---

## 🛠️ Tech Stack

- **React 18** — functional components, hooks
- **Tailwind CSS 3** — utility-first styling
- **React Context + useReducer** — state management
- **React Router DOM** — routing ready
- **Google Fonts** — Playfair Display + DM Sans
