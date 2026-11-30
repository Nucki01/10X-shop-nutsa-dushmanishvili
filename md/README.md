# 10X Shop — Vegan & Cruelty-Free Beauty Store

**Author:** Nutsa Dushmanishvili  
**Live Demo:** [https://10-x-shop-nutsa-dushmanishvili.vercel.app/](https://10-x-shop-nutsa-dushmanishvili.vercel.app/)  
**Repository:** [https://github.com/Nucki01/10X-shop-nutsa-dushmanishvili](https://github.com/Nucki01/10X-shop-nutsa-dushmanishvili)

---

## Overview

**10X Shop** is a responsive e-commerce Single Page Application (SPA) built with **React 19, TypeScript, Tailwind CSS v4, and React Router v7**. Inspired by the **Velvety — Beauty & Wellness UI Kit**, it features a 36-product 100% Vegan & Cruelty-Free beauty catalog integrated with the **DummyJSON API**.

---

## Key Features

- **Product Catalog (`/`)**:
  - 36 vegan beauty products across 3 categories (*Skincare*, *Hair Care*, *Body & Personal Care*).
  - Debounced search (`useDebounce` at `400ms`), category filtering, 5 sorting options, and 12-per-page pagination.
  - Full URL query parameter synchronization (`useSearchParams` for `?category=`, `?q=`, `?sort=`, `?page=`).
- **Product Details (`/products/:id`)**:
  - Dynamic product details with 3-thumbnail clickable image gallery, discounted Euro pricing, live stock badges (`In stock`, `Only N left!`, `Out of stock`), and quantity stepper.
  - Persistent customer reviews (`localStorage`) and related products from the same category.
- **User Authentication & Accounts (`/register`, `/login`, `/profile`, `/orders`)**:
  - Controlled registration and login forms with inline validation.
  - Protected `/profile` and `/orders` pages showing personal account statistics and past order history.
- **Shopping Cart, Wishlist (`♥`) & Per-User Persistence (`/cart`, `/wishlist`, `/checkout`)**:
  - Immutable cart operations (`addItem`, `removeItem`, `updateQuantity`, `clearCart`), floating bottom-right toast notifications (`CartToast`), and `10X10` promo code support (10% discount).
  - Wishlist heart toggle (`♥ / ♡`) on every product card and product details page with a dedicated `/wishlist` page and live Header count badge.
  - Account-linked cart & wishlist storage: signed-in users keep their saved cart and wishlist across sessions, while logging out hides account items from guest visitors.
- **Dark & Light Mode + Error Recovery**:
  - Custom botanical forest-green Dark Mode and warm cream Light Mode powered by Tailwind CSS v4 `@theme` tokens.
  - Route-level code splitting (`React.lazy` + `<Suspense>`), custom 404 page, and an `ErrorBoundary` fallback UI.
