# Travel India - Quick Setup Guide

## Quick Start

### Backend Setup (Django)

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

4. **Create admin user (optional):**
   ```bash
   python manage.py createsuperuser
   ```

5. **Start Django server:**
   ```bash
   python manage.py runserver
   ```
   
   The API will be available at: `http://127.0.0.1:8000/api/`

### Frontend Setup

1. **Simply open `index.html` in your web browser**
   
   OR use a local server:
   
   ```bash
   # Using Python (in project root)
   python -m http.server 8001
   ```
   
   Then visit: `http://localhost:8001`

## Testing the Application

1. **Browse the website** - Navigate through all pages
2. **Sign up** - Create a new account
3. **Login** - Use your credentials
4. **Browse packages** - View available travel packages
5. **Make a booking** - Fill in booking details
6. **View dashboard** - Check your booking history

## API Endpoints

- Destinations: `http://127.0.0.1:8000/api/destinations/`
- Packages: `http://127.0.0.1:8000/api/packages/`
- Bookings: `http://127.0.0.1:8000/api/bookings/` (requires authentication)
- Register: `POST http://127.0.0.1:8000/api/register/`
- Login: `POST http://127.0.0.1:8000/api/login/`

## Notes

- The frontend can work independently using localStorage if backend is not available
- Update `API_BASE_URL` in JavaScript files if using different port
- CORS is enabled for development (should be restricted in production)
