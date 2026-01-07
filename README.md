# Plants CRUD App (MERN-lite lab)

Simple full-stack CRUD app using Node.js, Express, EJS, and MongoDB (Mongoose).

Getting started

1. Copy `.env.example` to `.env` and set `MONGO_URI` if needed.
2. Install dependencies:

```bash
npm install
```

3. Run in development (requires `nodemon`) or production:

```bash
npm run dev
# or
npm start
```

App routes

- `GET /plants` — index
- `GET /plants/new` — form to create
- `POST /plants` — create
- `GET /plants/:id` — show
- `GET /plants/:id/edit` — edit form
- `PUT /plants/:id` — update
- `DELETE /plants/:id` — destroy
 - `GET /cars` — index
 - `GET /cars/new` — form to create
 - `POST /cars` — create
 - `GET /cars/:id` — show
 - `GET /cars/:id/edit` — edit form
 - `PUT /cars/:id` — update
 - `DELETE /cars/:id` — destroy
