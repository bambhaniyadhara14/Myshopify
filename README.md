# Myshopify -- E-commerce Website

Myshopify is an e-commerce website project with a React frontend and a
Node.js/Express backend. The frontend and backend are maintained in
separate folders.

## Tech Stack

**Frontend:** React, Vite, Bootstrap, React Icons, Axios, CSS

**Backend:** Node.js, Express.js, MongoDB, Mongoose, dotenv, CORS

## Project Structure

``` text
Myshopify/
│
└── Frontend/
    │
    ├── public/
    │
    ├── src/
    │   │
    │   ├── Admin/
    │   │   │
    │   │   ├── components/
    │   │   │
    │   │   ├── pages/
    │   │   │   └── Addproduct.jsx
    │   │   │
    │   │   └── ui/
    │   │       └── Addproduct.css
    │   │
    │   ├── assets/
    │   │
    │   ├── components/
    │   │
    │   ├── pages/
    │   │   ├── About.jsx
    │   │   ├── Account.jsx
    │   │   ├── Blog.jsx
    │   │   ├── Catalog.jsx
    │   │   ├── CatalogData.jsx
    │   │   ├── Collection.jsx
    │   │   ├── Home.jsx
    │   │   └── Sale.jsx
    │   │
    │   ├── ui/
    │   │
    │   ├── App.css
    │   ├── App.jsx
    │   └── main.jsx
    │
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── README.md
```

## Project Screenshots

Keep the image files in `Frontend/public/img/` with the exact filenames
shown below. These relative paths allow GitHub to display the images in
this README.

### Home Page

![Home Page](Frontend/public/img/Home.png)

### Header

![Header](Frontend/public/img/Header.png)

### Catalog

![Catalog](Frontend/public/img/Catalog.png)

### Collection

![Collection](Frontend/public/img/Collection.png)

### Sale

![Sale](Frontend/public/img/Sale.png)

### Today's Deal

![Today's Deal](Frontend/public/img/TodayDeal.png)

### Best Sellers

![Best Sellers](Frontend/public/img/best.png)

### Brand

![Brand](Frontend/public/img/Brand.png)

### Gift

![Gift](Frontend/public/img/Gift.png)

### Blog

![Blog](Frontend/public/img/Blog.png)

### About

![About](Frontend/public/img/about.png)

### Account

![Account](Frontend/public/img/account.png)

### Add Products -- Admin

![Add Products](Frontend/public/img/AddProducts.png)

### Views

![Views](Frontend/public/img/Views.png)

### Footer

![Footer](Frontend/public/img/Footer.png)

## Getting Started

### Backend Setup

``` bash
cd Backend
npm install
```

Create a `.env` file inside `Backend`:

``` env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend using the script in `Backend/package.json` (for
example, `npm run dev`). If no development script exists, run:

``` bash
node server.js
```

### Frontend Setup

Open another terminal:

``` bash
cd Frontend
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:3000`).

## Backend API

  Method   Endpoint      Description
  -------- ------------- ------------------------------
  GET      `/all-cart`   Fetch all product categories

The `/all-cart` API returns categories in a `categories` array, which is
used by the Add Product form to populate its category dropdown.

**Note:** The frontend Add Product form also calls `POST /add-product`.
Implement the matching backend route and product model before using that
feature.

## Security Notes

-   Do not upload `.env` to GitHub.
-   Keep MongoDB usernames and passwords private.
-   Add `.env` and `node_modules/` to `.gitignore`.
-   Configure MongoDB Atlas network access for the IP address used by
    your backend.

## Author

**Dhara Bambhaniya**
 
 Full-Stack Developer
