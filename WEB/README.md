# WEB - CSC336 Web Technologies Labs

All 15 labs from the CSC336 Web Technologies lab manual, solved: every
activity and graded lab task, each lab in its own folder with its own README.

| Lab | Title | How to run |
| --- | --- | --- |
| [Lab-01](Lab-01) | HTML Basics, Links and Tables | Open `index.html` |
| [Lab-02](Lab-02) | HTML5 Forms and Semantic Elements | Open `index.html` |
| [Lab-03](Lab-03) | CSS Basics | Open `index.html` |
| [Lab-04](Lab-04) | CSS Advanced Concepts | Open `index.html` |
| [Lab-05](Lab-05) | Responsive Layouts with Tailwind / Bootstrap | Open `index.html` or `bootstrap.html` |
| [Lab-06](Lab-06) | JavaScript Basics | Serve folder (`npx serve .`), open page |
| [Lab-07](Lab-07) | Form Validation and Regular Expressions | Serve folder (`npx serve .`), open page |
| [Lab-08](Lab-08) | jQuery, AJAX and JSON | Open `index.html` |
| [Lab-09](Lab-09) | Request/Response Handling (Express) | `npm install && npm start` |
| [Lab-10](Lab-10) | Sessions and Middleware | `npm install && npm start` |
| [Lab-11](Lab-11) | Database Connectivity (Mongoose/MongoDB) | `npm install`, MongoDB running, `node seed.js`, `npm start` |
| [Lab-12](Lab-12) | REST API Development and CRUD Operations | `npm install`, MongoDB running, `npm start` |
| [Lab-13](Lab-13) | React Application and Components | `npm install && npm run dev` |
| [Lab-14](Lab-14) | Hooks, Routing and REST API Integration | Lab 12 API running, then `npm install && npm run dev` |
| [Lab-15](Lab-15) | Web Application Security | `npm install && npm start` |

Notes:
- Labs 11-12 read `MONGODB_URI` from the environment (fallback
  `mongodb://127.0.0.1:27017/...`) and print a clear message if no database
  is reachable.
- Lab 12 is the manual's MongoDB/JWT REST API. The separate PostgreSQL
  Lab Assignment 4 submission lives outside this folder.
