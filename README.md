# Task Management System (Node.js & MongoDB)

A REST API for managing tasks, built with **Node.js, Express.js and MongoDB (Mongoose)**.
Users can create, view, update, delete, search, filter and sort tasks, and see a summary of task counts.
This is Milestone Project 3 (Database Management).

**Live API:** `<add your Render/Railway URL here>`
**GitHub:** `<add your repository URL here>`

## Features
- Create, read, update and delete tasks (CRUD)
- Schema validation with Mongoose plus request validation middleware
- Filter by status, priority and category
- Search by title (case-insensitive)
- Sort by creation date or due date
- Task summary (total / pending / in progress / completed)
- Centralised error handling with proper HTTP status codes
- **Bonus:** pagination, task categories, overdue tasks endpoint

## Tech stack
Node.js, Express.js, MongoDB, Mongoose, dotenv, Nodemon, Postman

## Folder structure
```
task-management-system/
├── config/db.js
├── models/taskModel.js
├── controllers/taskController.js
├── routes/taskRoutes.js
├── middleware/
│   ├── errorMiddleware.js
│   └── validateTask.js
├── postman/Task_Management_API.postman_collection.json
├── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup
1. Clone the repository and install dependencies
   ```bash
   git clone <your-repo-url>
   cd task-management-system
   npm install
   ```
2. Create a `.env` file from the example and fill in your values
   ```bash
   cp .env.example .env
   ```
3. Start the server
   ```bash
   npm run dev     # with nodemon
   npm start       # production
   ```
The API runs at `http://localhost:5000`.

## Environment variables
| Variable   | Description                                   |
|------------|-----------------------------------------------|
| `PORT`     | Port for the server (default 5000)            |
| `MONGO_URI`| MongoDB connection string (local or Atlas)    |

Never commit `.env`; it is excluded by `.gitignore`.

## Task schema
| Field       | Type     | Notes                                          |
|-------------|----------|------------------------------------------------|
| `_id`       | ObjectId | Auto-generated                                 |
| `title`     | String   | Required, max 150 chars                        |
| `description`| String  | Optional                                       |
| `status`    | String   | `Pending` (default), `In Progress`, `Completed`|
| `priority`  | String   | `Low`, `Medium` (default), `High`              |
| `category`  | String   | `Personal`, `Work`, `Study`, `Other` (default) |
| `dueDate`   | Date     | Optional                                       |
| `createdAt` / `updatedAt` | Date | Automatic                          |

## API endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/` | Server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Task summary counts |
| GET | `/api/tasks/overdue` | Overdue, not-completed tasks (bonus) |

### Query parameters for `GET /api/tasks`
| Param | Example | Description |
|-------|---------|-------------|
| `status` | `?status=Pending` | Filter by status |
| `priority` | `?priority=High` | Filter by priority |
| `category` | `?category=Study` | Filter by category |
| `search` | `?search=assignment` | Search in title |
| `sort` | `?sort=latest` | `latest`, `oldest`, `dueDate`, `-dueDate` |
| `page`, `limit` | `?page=2&limit=5` | Pagination (default 1 / 10, max limit 100) |

Filters can be combined, e.g. `/api/tasks?status=Pending&priority=High&sort=dueDate`.

### Sample request
`POST /api/tasks`
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```

### Status codes
| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Invalid input / invalid ID |
| 404 | Task or route not found |
| 500 | Internal server error |

## Testing with Postman
Import `postman/Task_Management_API.postman_collection.json`. The collection uses a `baseUrl` variable
(set it to your live URL after deployment). "Create task" saves the new `_id` into `taskId` automatically,
so the single/update/delete requests work right after it. An "Error cases" folder covers 400 and 404 responses.

## Deployment (Render + MongoDB Atlas)
1. Create a free MongoDB Atlas cluster, add a database user, and allow network access (0.0.0.0/0 for Render).
2. Copy the connection string into Render's environment variables as `MONGO_URI`.
3. On Render: New > Web Service > connect the GitHub repo. Build command `npm install`, start command `npm start`.
4. Paste the live URL at the top of this README and into the Postman `baseUrl` variable.

## AI usage note
<Edit this before submitting: describe where AI tools helped (e.g. project scaffolding, debugging, README drafting)
and confirm you understand every part of the code.>
