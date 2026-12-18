# Lab-11: Database Connectivity through Mongoose/MongoDB

## Included
- Activity 1: connect + insert sample students on first run
- Activity 2: full Student CRUD (201/400/404 as in manual)
- Activity 3: marks validation, `GET /students?minMarks=&page=&limit=` with `{page,limit,total,results}`
- Lab Task 1: Product catalogue model + CRUD
- Lab Task 2: Order referencing Product, `GET /orders/:id` with populate
- Lab Task 3: `seed.js` inserting 8 products with summary count

## How to run
`npm install`, start MongoDB (or set `MONGODB_URI` to Atlas), `node seed.js`, then `npm start`. Without a database the server still starts and prints a clear connection message.
