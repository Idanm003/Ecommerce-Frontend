# IM-Tech – Shopping Website (Frontend)

IM-Tech is an online electronics store built with **React** and **Material-UI**.
Users can browse items with live stock, search with suggestions, save favorites, build an order and pay for it.

This repository is the **frontend**. It works together with the [IM-Tech backend](https://github.com/Idanm003/Ecommerce-Backend) (Java, Spring Boot, H2).

## Features

- **Main page** – store heading with a picture, a search area and a grid of all items (title, photo, price in USD, stock).
- **Search** – suggestions appear while typing (after 2 letters). Enter or the Search button shows all matching items, or a "No items found" message.
- **Item page** – a page for each item, opened by clicking a card or a suggestion.
- **Sign up / Login / Logout** – create an account with first name, last name, email, phone, country, city, username and password. Login is kept in a secure HttpOnly cookie.
- **Favorites** – add or remove items with the heart. Saved in the backend, so they are still there after logging out and back in.
- **Orders** – "Add to order" creates a pending (TEMP) order. On the order page you can change quantities, remove items and pay. Paying closes the order (CLOSE) and lowers the stock. Removing every item deletes the order. Closed orders are read-only.
- **Stock** – you can't order more than the stock. Sold-out items show "0 items left in stock".
- **Profile** – edit your details, change your username and password, or delete your account (this also deletes your favorites and orders).
- **Dark / light mode** – a toggle in the navbar.
- **Responsive** – works on phones, tablets, laptops and wide screens.

## Tech stack

| Part          | Technology                                                      |
| ------------- | --------------------------------------------------------------- |
| UI            | React 19 (function components, useState, useEffect, useContext) |
| Routing       | React Router 7                                                  |
| Backend calls | axios                                                           |
| UI components | Material-UI 9                                                   |
| Styling       | CSS Modules + CSS variables                                     |
| Build tool    | Vite 8                                                          |

## Project logic

- **Backend connection** – every backend URL is in `src/components/services/api.js`. Vite forwards every `/api` request to `http://localhost:8080` (see `vite.config.js`).
- **Login (cookies)** – when you log in, the backend saves the JWT token in an **HttpOnly cookie** named `jwt`. The browser stores the cookie and sends it with every request, so the frontend never handles the token. `axiosInstance.js` sets `withCredentials: true`, and the functions in `api.js` don't take a token or build an `Authorization` header.
  - **Why a cookie and not `sessionStorage`:** JavaScript can't read an HttpOnly cookie, so a script injected into the page (XSS) can't steal the token. A token in `sessionStorage` can be read by any script on the page.
  - **Knowing who is logged in:** because JavaScript can't read the cookie, `AuthProvider` asks the backend when the app loads (`GET /api/profile`). If it succeeds, it keeps the **username** in React state (`auth`). If it fails, nobody is logged in. Nothing is shown until this check finishes, so pages don't flash "Please login".
  - **Logout** – `AuthProvider` calls `POST /api/public/logout`, and the backend deletes the cookie.
  - The cookie lasts 10 hours (the same as the token). You stay logged in after a refresh, in every tab, and after closing and reopening the browser.
- **Favorites** – `FavoritesProvider` loads the user's favorite item ids after login and shares `isFavorite` and `toggleFavorite` with every page.
- **Orders** – each user can have one pending order. The order page shows the same layout for pending and closed orders, with edit and pay buttons only for the pending one.

## Folder structure

```
src/
├── main.jsx                 app start: theme + router
├── App.jsx                  providers, navbar and the page routes
├── theme.js                 Material-UI dark and light themes
├── index.css                colors (CSS variables) and page layout
├── utils/utils.js           formatPrice, formatStock, formatDate
└── components/
    ├── context/             AuthProvider, FavoritesProvider, ThemeModeProvider
    ├── services/            axiosInstance.js, api.js
    ├── Navbar/              top navigation bar
    ├── Home/                main page
    ├── SearchBar/           search with suggestions
    ├── Items/               ItemList, ItemCard, FavoriteButton, AddToOrderButton
    ├── ItemDetails/         single item page
    ├── Login/  Register/    login and sign-up forms
    ├── Favorites/           favorites page
    ├── Orders/              order list (pending order first and highlighted)
    ├── OrderPage/           one order (OrderPage, OrderItem)
    ├── Profile/             profile page
    └── shared/              Form.module.css used by all forms
```

## How to run

1. Start the backend (from the backend repository):
   ```bash
   ./gradlew bootRun
   ```
2. Start the frontend:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:5173

Demo users from the backend: `Idan` / `1234` and `Dana` / `1234`.
