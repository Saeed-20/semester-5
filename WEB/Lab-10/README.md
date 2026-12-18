# Lab-10: Working with Sessions and Middleware

## Included
- Activity 1: cookie visit counter (`GET /visits`)
- Activity 2: login/logout with express-session, protected `/profile`
- Activity 3: logging middleware + centralized error handler (`GET /boom`)
- Lab Task 1: session cart (`POST /cart/add`, `GET /cart`, `POST /cart/clear`)
- Lab Task 2: role in session + `requireAdmin`, guest gets 403 on `/admin/reports`
- Lab Task 3: custom rate limiter on `/search` (5 requests / 10s / IP, then 429)

## How to run
`npm install` then `npm start`. Demo logins: admin/admin123, guest/guest123.
