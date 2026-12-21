# Trendora

Trendora is an online shop. Users can browse products, add items to a cart and wishlist, and place orders. Admins can manage users, products, categories, and orders.

The app is a monorepo. It has an Express API and a React web app.

## Tech stack

- **Web app** (`apps/web`): React, Vite, Redux Toolkit, React Router, Bootstrap, Axios.
- **API** (`apps/api`): Node.js, Express, Mongoose, MongoDB, JSON Web Token for login, Multer for image uploads.
- **Root**: npm workspaces and `concurrently`.

## Folder structure

```
trendora/
├─ apps/
│  ├─ api/                     # Express API
│  │  ├─ src/
│  │  │  ├─ server.js          # starts the server
│  │  │  ├─ config/db.js       # MongoDB connection
│  │  │  ├─ models/            # Mongoose models
│  │  │  ├─ controllers/       # route logic
│  │  │  ├─ routes/            # API paths
│  │  │  ├─ middleware/        # auth checks, file upload
│  │  │  └─ utils/             # password helpers
│  │  ├─ uploads/              # saved product images
│  │  └─ package.json
│  └─ web/                     # React web app
│     ├─ public/               # static files, Netlify redirect file
│     ├─ src/
│     │  ├─ pages/             # one file per screen (public, auth, user, admin)
│     │  ├─ components/        # Navbar, Footer
│     │  ├─ Redux/             # auth, cart, wishlist state
│     │  ├─ Routes/            # admin and user route guards
│     │  ├─ lib/api.js         # API base URL
│     │  └─ assets/
│     └─ package.json
├─ package.json                # workspace scripts
└─ README.md
```

## Requirements

- Node.js 18 or newer
- npm
- A MongoDB database (local or Atlas)

## Setup

1. Install all packages from the root folder:

   ```bash
   npm install
   ```

2. Create `apps/api/.env` (see `apps/api/.env.example`):

   ```env
   PORT=5000
   Mongo_URL=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   CLIENT_URL=http://localhost:5173
   ```

   `BLOB_READ_WRITE_TOKEN` is optional in development. Without it, uploads are saved to `apps/api/uploads`.

3. Optional: create `apps/web/.env` only if the API is not on the same origin:

   ```env
   VITE_API_URL=http://localhost:5000
   ```

   By default the web app calls `/api` and `/uploads` on its own origin. In local dev, Vite proxies those paths to `http://localhost:5000`.

4. Start both apps:

   ```bash
   npm run dev
   ```

   The API runs at `http://localhost:5000`. The web app runs at `http://localhost:5173`.

## Root scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the API and the web app together. |
| `npm run dev:api` | Starts only the API with nodemon. |
| `npm run dev:web` | Starts only the web app with Vite. |
| `npm run build` | Builds the web app into `apps/web/dist`. |
| `npm run start` | Starts the API in normal mode. |

## User roles

The `role` field on a user controls access.

- `0`: normal user
- `1`: admin

New users always get role `0`. To make an admin, set `role` to `1` in the database.

## API routes

Base path: `/api`

### Auth (`/api/auth`)

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| POST | `/register` | Public | Create a user. |
| POST | `/login` | Public | Log in and get a token. |
| GET | `/test` | Admin | Check admin access. |
| GET | `/users` | Admin | List all users. |
| PUT | `/users/:id` | Admin | Update name, email, phone, or role. |
| DELETE | `/users/:id` | Admin | Delete a user. |

### Products (`/api/product`)

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/all-products` | Public | List all products. |
| POST | `/create-product` | Admin | Add a product with an image. |
| PUT | `/update-product/:id` | Admin | Update a product. |
| DELETE | `/delete-product/:id` | Admin | Delete a product. |

### Categories (`/api/category`)

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/all-category` | Public | List all categories. |
| POST | `/create-category` | Admin | Add a category. |
| PUT | `/update-category/:id` | Admin | Update a category. |
| DELETE | `/delete-category/:id` | Admin | Delete a category. |

### Orders (`/api/order`)

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| POST | `/create` | Signed-in user | Place an order. |
| GET | `/my-orders` | Signed-in user | List the user's orders. |
| PUT | `/cancel/:id` | Signed-in user | Cancel an order that is Placed or Processing. |
| GET | `/all-orders` | Admin | List all orders. |
| PUT | `/update-status/:id` | Admin | Change the order status. |

Admin routes need a token from login: send it in the `Authorization` header as `Bearer <token>`.

Uploaded images are served from `/uploads/<file name>`.

## Pages

Public pages: Home, Shop, Product details, Cart, Checkout, Wishlist, Profile, My orders, About, Contact, FAQ, Shipping, Returns, Privacy, Login, Register.

Admin pages under `/dashboard/admin`: Dashboard, Users, Products, Categories, Orders.

User dashboard: `/dashboard/user`.

## Deployment

### Vercel (services)

The root `vercel.json` deploys both apps as one Vercel project. `api` is reachable at `/api` and `/uploads`. `web` serves all other paths. No service bindings are used because the browser calls the API directly.

Set `Mongo_URL`, `JWT_SECRET`, `NODE_ENV=production`, and `CLIENT_URL` (the public site address, for example `https://your-app.vercel.app`) in the Vercel project environment variables. Leave `VITE_API_URL` unset.

Create a Blob store in the Vercel project. Vercel sets `BLOB_READ_WRITE_TOKEN` for you. The API uses Vercel Blob for new product images, because Vercel functions do not keep files on local disk. Old `/uploads/...` images are still served from the files in `apps/api/uploads`.

The API stops on start if `Mongo_URL` or `JWT_SECRET` is missing.

### Web app (Netlify)

- The site address is `https://trendsora.netlify.app/`.
- Set the build command to `npm run build` and the publish folder to `apps/web/dist`.
- Set `VITE_API_URL` in the site environment settings to the deployed API address.
- `apps/web/public/_redirects` sends all paths to `index.html`, so page refresh works.

### API

- Set `NODE_ENV=production`.
- Set `Mongo_URL`, `JWT_SECRET`, and `CLIENT_URL` (`https://trendsora.netlify.app`).
- CORS allows only `CLIENT_URL`, the Netlify address, and local dev when not in production.
- Uploaded images are saved in Vercel Blob when `BLOB_READ_WRITE_TOKEN` is set. Without it, they are saved on local disk in `apps/api/uploads`.
