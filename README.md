# First Express API – CloudVault

A RESTful API built with Node.js and Express.js as part of the SkillMe CloudVault tasks.

## Features

- Get all items.
- Get an item by ID.
- Filter items by type (`note` or `link`).
- Create new items.
- Update existing items.
- Delete items.
- Input validation.
- Custom Logger Middleware.
- Express Router for organized routes.

## Technologies Used

- Node.js
- Express.js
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

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/items` | Get all items |
| GET | `/api/items/:id` | Get item by ID |
| POST | `/api/items` | Create a new item |
| PUT | `/api/items/:id` | Update an item |
| DELETE | `/api/items/:id` | Delete an item |

## Item Types

- `note`
- `link`

## Validation

- Title is required.
- Title must be less than 100 characters.
- Type must be `note` or `link`.
- Link content must start with `http`.

## Project Structure

```text
first-express-api/
├── routes/
│   └── items.js
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Author

Abdelrhman Mohamed

GitHub: [abdommoohh123-oss](https://github.com/abdommoohh123-oss)