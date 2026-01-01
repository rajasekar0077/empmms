# Employee Management System (empmms)

A minimal full-stack CRUD application for managing employee records with authentication and validation.

## Features

- **Authentication**: JWT-based login with bcrypt password hashing
- **CRUD Operations**: Create, read, update, delete employee records
- **Validation**: Input validation on both client and server
- **Protected Routes**: Employee endpoints require JWT authentication
- **Database**: SQLite for persistent storage
- **Frontend**: React with Vite for fast development

## Project Structure

```
empmms/
├── server/                     # Express backend
│   ├── index.js               # Server entry point
│   ├── db.js                  # SQLite connection
│   ├── init_db.js             # Database initialization
│   ├── middleware/auth.js     # JWT authentication
│   ├── routes/
│   │   ├── auth.js            # Login endpoint
│   │   └── employees.js       # CRUD routes
│   └── package.json
├── client/                     # React frontend
│   ├── src/
│   │   ├── main.jsx           # Entry point
│   │   ├── App.jsx            # Main component
│   │   ├── Login.jsx          # Login form
│   │   ├── EmployeeList.jsx   # CRUD UI
│   │   ├── api.js             # API client
│   │   └── styles.css
│   ├── vite.config.js
│   ├── index.html
│   └── package.json
└── README.md
```

## Quick Start

### Server

```powershell
cd .\server
npm install
npm run init-db
npm start
```

Server runs on `http://localhost:4000`

### Client

```powershell
cd .\client
npm install
npm run dev
```

Client runs on `http://localhost:5173`

## Default Credentials

- **Username**: `admin`
- **Password**: `admin123`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login and get JWT token

### Employees (all require `Authorization: Bearer <TOKEN>`)
- `GET /api/employees` - List all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Technology Stack

### Backend
- Express.js
- SQLite3
- JWT (jsonwebtoken)
- Bcrypt for password hashing
- Express-validator for input validation

### Frontend
- React 18
- Vite
- Axios for API calls
- CSS for styling

## Example Usage

### Login
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Create Employee
```bash
curl -X POST http://localhost:4000/api/employees \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john@example.com","position":"Developer","salary":75000}'
```

### List Employees
```bash
curl http://localhost:4000/api/employees \
  -H "Authorization: Bearer <TOKEN>"
```
