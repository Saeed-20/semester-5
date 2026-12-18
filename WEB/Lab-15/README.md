# Lab-15: Web Application Security

## Included
- Activity 1: bcrypt register/login, password never returned, hashes only
- Activity 2: helmet headers, CORS allow-list (localhost:5173), login rate limit 5/10min then 429, operator-key sanitising
- Activity 3: NoSQL injection unsafe vs safe login, XSS unsafe vs escaped search
- Lab Task 1: JWT expiresIn '2m', expired token gets 401, re-login issues a fresh token
- Lab Task 2: helmet header checklist in SECURITY.md
- Lab Task 3: OWASP Top 10 mapping table in SECURITY.md

## How to run
`npm install` then `npm start`. Register, login, call `/api/protected` with the Bearer token; wait 2 minutes to see expiry reject it, then login again.
