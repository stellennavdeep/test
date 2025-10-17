# React + Laravel Full-Stack Application

This is a complete full-stack application built with React (frontend) and Laravel (backend) with authentication using Laravel Sanctum.

## Project Structure

```
├── laravel-backend/          # Laravel API backend
├── react-frontend/           # React frontend application
└── README.md                # This file
```

## Features

- **Backend (Laravel)**:
  - Laravel 12.x with latest features
  - Laravel Sanctum for API authentication
  - CORS configured for React frontend
  - RESTful API endpoints for authentication
  - SQLite database (can be changed to MySQL/PostgreSQL)

- **Frontend (React)**:
  - React 18 with latest features
  - React Router for navigation
  - Axios for API calls
  - Context API for state management
  - Tailwind CSS for styling
  - Protected routes
  - Authentication forms (Login/Register)
  - Dashboard with user information

## Prerequisites

- PHP 8.1 or higher
- Composer
- Node.js 20.x or higher
- npm or yarn

## Installation & Setup

### 1. Backend Setup (Laravel)

```bash
# Navigate to Laravel backend
cd laravel-backend

# Install dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Run database migrations
php artisan migrate

# Start the Laravel development server
php artisan serve
```

The Laravel API will be available at `http://localhost:8000`

### 2. Frontend Setup (React)

```bash
# Navigate to React frontend (in a new terminal)
cd react-frontend

# Install dependencies
npm install

# Start the React development server
npm run dev
```

The React application will be available at `http://localhost:5173`

## API Endpoints

### Authentication Routes

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user (requires authentication)
- `GET /api/auth/user` - Get current user (requires authentication)

### Example API Usage

```javascript
// Register
const response = await fetch('http://localhost:8000/api/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  })
});

// Login
const response = await fetch('http://localhost:8000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'password123'
  })
});
```

## Frontend Routes

- `/` - Redirects to dashboard (if authenticated) or login
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Protected dashboard (requires authentication)

## Authentication Flow

1. User registers or logs in through the React frontend
2. Laravel Sanctum generates an API token
3. Token is stored in localStorage and sent with subsequent requests
4. Protected routes check for authentication status
5. API calls include the Bearer token in the Authorization header

## Development

### Backend Development

```bash
cd laravel-backend
php artisan serve
```

### Frontend Development

```bash
cd react-frontend
npm run dev
```

### Building for Production

```bash
# Build React frontend
cd react-frontend
npm run build

# Laravel backend is ready for production deployment
cd laravel-backend
composer install --optimize-autoloader --no-dev
```

## Configuration

### Laravel Environment Variables

Key environment variables in `laravel-backend/.env`:

```env
APP_URL=http://localhost:8000
DB_CONNECTION=sqlite
DB_DATABASE=/absolute/path/to/database.sqlite
SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost
```

### React Configuration

The API base URL is configured in `react-frontend/src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

## Troubleshooting

### CORS Issues

If you encounter CORS issues, ensure:
1. Laravel CORS configuration allows your React frontend origin
2. Sanctum stateful domains are properly configured
3. Both servers are running on the expected ports

### Database Issues

If you have database issues:
1. Ensure the SQLite database file exists and is writable
2. Run `php artisan migrate` to create necessary tables
3. Check Laravel logs in `storage/logs/`

## Technologies Used

### Backend
- Laravel 12.x
- Laravel Sanctum
- PHP 8.3+
- SQLite (default, configurable)

### Frontend
- React 18
- React Router DOM
- Axios
- Tailwind CSS
- Vite

## License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
