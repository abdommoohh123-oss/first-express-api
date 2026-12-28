# CloudVault – RESTful Secure API & Resource Management Hub

A RESTful API built with Node.js, Express.js, and SQLite as part of the SkillMe CloudVault internship tasks.

## Features

- Full CRUD operations (Create, Read, Update, Delete).
- SQLite database integration using better-sqlite3.
- Persistent data storage.
- Filter items by type (`note` or `link`).
- Search items by title.
- Pagination using `page` and `limit`.
- Sort items by newest or oldest.
- Input validation.
- Custom Logger Middleware.
- Central Error Handling Middleware.
- Organized routes using Express Router.
- SQL queries with parameterized placeholders to help prevent SQL Injection.

## Technologies Used

- Node.js
- Express.js
- SQLite
- better-sqlite3
- JavaScript
- Nodemon
- Thunder Client

## Installation

Clone the repository:

```bash
git clone https://github.com/abdommoohh123-oss/first-express-api.git
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The server runs at:

`http://localhost:3000`

## Database

The project uses SQLite with `better-sqlite3`.

- Database file: `vault.db`
- Database connection and table creation: `db.js`
- Table: `items`
- Data persists after server restarts.
- Database files are excluded from Git using `.gitignore`.

Each item contains:

| Field | Description |
|---|---|
| id | Unique item ID |
| title | Item title |
| type | note or link |
| content | Item content |
| created_at | Creation timestamp |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/items` | Get items with pagination |
| GET | `/api/items/:id` | Get item by ID |
| POST | `/api/items` | Create a new item |
| PUT | `/api/items/:id` | Update an item |
| DELETE | `/api/items/:id` | Delete an item |

## Search, Filtering & Pagination

Search by title:

`GET /api/items?search=react`

Filter by type:

`GET /api/items?type=note`

Pagination:

`GET /api/items?page=1&limit=10`

Combine search, filtering, and pagination:

`GET /api/items?type=note&search=react&page=1&limit=5`

The response includes:

- `page`
- `limit`
- `total`
- `items`

The maximum allowed limit is 50.

## Sorting

Sort newest first:

`GET /api/items?sort=newest`

Sort oldest first:

`GET /api/items?sort=oldest`

## Validation

- Title is required.
- Title must be less than 100 characters.
- Type must be `note` or `link`.
- Link content must start with `http`.
- Page must be a positive integer.
- Limit must be between 1 and 50.
- Sort must be `newest` or `oldest`.

## Error Handling

A centralized error-handling middleware catches forwarded application errors and returns a JSON response with HTTP status `500`.

## Project Structure

```text
first-express-api/
├── routes/
│   └── items.js
├── db.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Author

Abdelrhman Mohamed

GitHub: https://github.com/abdommoohh123-oss