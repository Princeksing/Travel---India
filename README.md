# Travel India - Complete Travel Booking Website

A full-stack travel booking website with Django backend and vanilla HTML/CSS/JavaScript frontend.

## Features

### Frontend
- **9 Complete Pages**: Home, Destinations, Packages, Booking, Login, Signup, Dashboard, Contact, About
- **Responsive Design**: Mobile-friendly with modern UI
- **Interactive Features**: 
  - Image slider on homepage
  - Search and filter destinations
  - Package sorting
  - Form validation
  - Modal popups
  - Smooth scrolling and animations

### Backend (Django)
- **REST API** with Django REST Framework
- **SQLite Database** with CRUD operations
- **Models**: Destinations, Packages, Bookings, User Profiles
- **Authentication**: Token-based authentication
- **API Endpoints**:
  - `/api/destinations/` - CRUD for destinations
  - `/api/packages/` - CRUD for packages
  - `/api/bookings/` - CRUD for bookings
  - `/api/register/` - User registration
  - `/api/login/` - User login
  - `/api/profile/` - User profile management

## Project Structure

```
travel/
├── index.html
├── destinations.html
├── packages.html
├── booking.html
├── login.html
├── signup.html
├── dashboard.html
├── contact.html
├── about.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── auth.js
│   └── booking.js
├── images/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── travel_india/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   └── api/
│       ├── __init__.py
│       ├── models.py
│       ├── views.py
│       ├── serializers.py
│       ├── urls.py
│       ├── admin.py
│       └── apps.py
└── README.md
```

## Setup Instructions

### Prerequisites
- Python 3.8 or higher
- pip (Python package installer)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment (recommended):**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - Linux/Mac:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create superuser (optional, for admin access):**
   ```bash
   python manage.py createsuperuser
   ```

7. **Load sample data (optional):**
   ```bash
   python manage.py shell
   ```
   Then in the shell:
   ```python
   from api.models import Destination, Package
   
   # Create sample destinations
   dest1 = Destination.objects.create(
       name="Taj Mahal, Agra",
       description="Iconic white marble mausoleum",
       location="Agra, Uttar Pradesh",
       region="north",
       image="https://via.placeholder.com/400x300"
   )
   
   dest2 = Destination.objects.create(
       name="Kerala Backwaters",
       description="Serene backwater experiences",
       location="Kerala",
       region="south",
       image="https://via.placeholder.com/400x300"
   )
   
   # Create sample packages
   Package.objects.create(
       name="Golden Triangle Tour",
       description="Delhi, Agra, Jaipur",
       price=25000,
       duration=5,
       destination=dest1
   )
   
   Package.objects.create(
       name="Kerala Backwaters",
       description="Houseboat experience",
       price=18000,
       duration=4,
       destination=dest2
   )
   ```

8. **Run development server:**
   ```bash
   python manage.py runserver
   ```
   The API will be available at `http://127.0.0.1:8000/api/`

### Frontend Setup

1. **Open the HTML files directly in a browser:**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8001
     
     # Using Node.js (if installed)
     npx http-server
     ```

2. **Update API URL (if needed):**
   - If Django is running on a different port, update the `API_BASE_URL` in:
     - `js/main.js`
     - `js/auth.js`
     - `js/booking.js`

## Usage

### Accessing the Website
1. **Frontend**: Open `index.html` in your browser or visit `http://localhost:8001`
2. **Backend API**: Visit `http://127.0.0.1:8000/api/` for API endpoints
3. **Admin Panel**: Visit `http://127.0.0.1:8000/admin/` for Django admin

### Testing the Application

1. **Browse Destinations**: Navigate to destinations page to see all available destinations
2. **View Packages**: Check packages page for travel packages
3. **Create Account**: Sign up for a new account
4. **Login**: Use your credentials to login
5. **Make Booking**: Select a package and fill in booking details
6. **View Dashboard**: Check your booking history in dashboard

## API Endpoints

### Destinations
- `GET /api/destinations/` - List all destinations
- `POST /api/destinations/` - Create destination (admin only)
- `GET /api/destinations/{id}/` - Get destination details
- `PUT /api/destinations/{id}/` - Update destination (admin only)
- `DELETE /api/destinations/{id}/` - Delete destination (admin only)

### Packages
- `GET /api/packages/` - List all packages
- `GET /api/packages/?destination={id}` - Filter packages by destination
- `POST /api/packages/` - Create package (admin only)
- `GET /api/packages/{id}/` - Get package details

### Bookings
- `GET /api/bookings/` - List user's bookings (authenticated)
- `POST /api/bookings/` - Create booking (authenticated)
- `GET /api/bookings/{id}/` - Get booking details
- `PATCH /api/bookings/{id}/cancel/` - Cancel booking

### Authentication
- `POST /api/register/` - Register new user
- `POST /api/login/` - Login user
- `GET /api/profile/` - Get user profile (authenticated)
- `PUT /api/profile/` - Update user profile (authenticated)

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Django 4.2.7, Django REST Framework
- **Database**: SQLite
- **Authentication**: Django REST Framework Token Authentication
- **API**: RESTful API with Django REST Framework

## Notes

- The frontend works independently and can function with localStorage fallback if the backend is not available
- CORS is enabled for development (should be restricted in production)
- The application uses SQLite by default (easy to switch to PostgreSQL for production)
- All sensitive data should be properly secured in production environment

## License

This project is created for educational purposes.

## Support

For issues or questions, please refer to the Django documentation or create an issue in the repository.
