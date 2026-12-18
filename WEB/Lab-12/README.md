# Lab-12: REST API Development and CRUD Operations

## Included
- Activity 1: modular product CRUD controller, `{success,data}` / `{success,error}` envelope, 201/400/404
- Activity 2: router modularisation, 404 handler, centralized 500 error handler
- Activity 3: JWT login (bcrypt, 1h expiry), requireAuth protecting DELETE
- Lab Task 1: `?search=&category=&page=&limit=` with meta {total,page,limit,pages}
- Lab Task 2: role field, staff token gets 403 on DELETE, admin allowed
- Lab Task 3: versioned `/api/v1/products` and `/api/v1/auth` with explanation comment

## How to run
`npm install`, start MongoDB (or set `MONGODB_URI`), set `JWT_SECRET`, then `npm start`. Register a user at `POST /api/v1/auth/register`, login for a token, send it as `Authorization: Bearer <token>` for DELETE.
