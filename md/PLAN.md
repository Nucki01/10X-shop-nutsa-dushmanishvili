# 10X Shop — Architecture & Development Plan

**Author:** Nutsa Dushmanishvili  
**Repository:** `10X-shop-nutsa-dushmanishvili`  
**Design System:** Velvety — Beauty & Wellness Website UI Kit (Figma)

---

## 1. Architecture Overview

- **React 19 & Router v7:** Modular component hierarchy with shared `Layout`, lazy-loaded routes (`React.lazy` + `<Suspense>`), and `ProtectedRoute` guards for `/checkout`, `/orders`, and `/profile`.
- **TypeScript (Strict Mode):** Domain interfaces (`Product`, `CartItem`, `RegisteredUser`, `Order`), utility types (`Pick`), discriminated unions (`AsyncState<T>`), and runtime type guards (`isValidCartItem`).
- **Tailwind CSS v4:** Custom `@theme` tokens for the Velvety editorial aesthetic and a botanical forest-green Dark Mode (`@custom-variant dark`).
- **State & Storage:** Dedicated React Contexts (`AuthContext`, `CartContext`, `ThemeContext`) backed by a generic `StorageService` class for per-user cart and order persistence.

---

## 2. Development Milestones

1. **Foundation & Routing:** Configured Vite, React 19, strict TypeScript, Tailwind CSS v4, shared `Layout`, `Header`, `Footer`, and `NotFoundPage`.
2. **Authentication & Accounts:** Built `/register` and `/login` with validation, session persistence, and protected routes.
3. **Catalog & Discovery:** Integrated DummyJSON API with 36 vegan beauty products, debounced search (`useDebounce`), category filtering, 5 sorting options, 12-per-page pagination, and URL search parameter synchronization (`useSearchParams`).
4. **Product Experience:** Built `/products/:id` with a 3-thumbnail image gallery switcher, stock status badges, customer reviews, and related products.
5. **Cart, Checkout & Order History:** Built immutable per-user cart state, `10X10` promo code support, validated shipping checkout, order confirmation, and `/profile` + `/orders` history views.
