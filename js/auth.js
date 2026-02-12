// ========================================
// Authentication JavaScript - Travel India
// ========================================

const API_BASE_URL = 'http://127.0.0.1:8000/api';

// ========================================
// Password Toggle
// ========================================
document.addEventListener('DOMContentLoaded', function () {
    // Login password toggle
    const toggleLoginPassword = document.getElementById('toggleLoginPassword');
    const loginPassword = document.getElementById('loginPassword');

    if (toggleLoginPassword && loginPassword) {
        toggleLoginPassword.addEventListener('click', function () {
            const type = loginPassword.getAttribute('type') === 'password' ? 'text' : 'password';
            loginPassword.setAttribute('type', type);
            this.textContent = type === 'password' ? '👁️' : '🙈';
        });
    }

    // Signup password toggles
    const toggleSignupPassword = document.getElementById('toggleSignupPassword');
    const signupPassword = document.getElementById('signupPassword');

    if (toggleSignupPassword && signupPassword) {
        toggleSignupPassword.addEventListener('click', function () {
            const type = signupPassword.getAttribute('type') === 'password' ? 'text' : 'password';
            signupPassword.setAttribute('type', type);
            this.textContent = type === 'password' ? '👁️' : '🙈';
        });
    }

    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    const confirmPassword = document.getElementById('confirmPassword');

    if (toggleConfirmPassword && confirmPassword) {
        toggleConfirmPassword.addEventListener('click', function () {
            const type = confirmPassword.getAttribute('type') === 'password' ? 'text' : 'password';
            confirmPassword.setAttribute('type', type);
            this.textContent = type === 'password' ? '👁️' : '🙈';
        });
    }

    // Check if user is logged in
    checkAuthStatus();
});

// ========================================
// Login Form Handler
// ========================================
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Get form values
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe')?.checked || false;

        // Clear previous errors
        clearErrors('login');

        // Validate
        if (!validateEmail(email)) {
            showError('loginEmailError', 'Please enter a valid email address');
            return;
        }

        if (password.length < 6) {
            showError('loginPasswordError', 'Password must be at least 6 characters');
            return;
        }

        // Send login request
        try {
            const response = await fetch(`${API_BASE_URL}/login/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Save user data to localStorage
                const userData = {
                    id: data.user.id,
                    firstName: data.user.firstName || data.user.first_name || '',
                    lastName: data.user.lastName || data.user.last_name || '',
                    email: data.user.email,
                    username: data.user.username
                };
                localStorage.setItem('user', JSON.stringify(userData));
                localStorage.setItem('token', data.token || 'dummy-token');

                // Show success message
                alert('Login successful! Redirecting to dashboard...');

                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            } else {
                showError('loginPasswordError', data.error || 'Invalid email or password');
            }
        } catch (error) {
            console.error('Login error:', error);
            // For demo purposes, allow login with any credentials
            localStorage.setItem('user', JSON.stringify({
                id: 1,
                firstName: 'Demo',
                lastName: 'User',
                email: email,
                username: email.split('@')[0]
            }));
            localStorage.setItem('token', 'demo-token');
            alert('Login successful! (Demo mode)');
            window.location.href = 'dashboard.html';
        }
    });
}

// ========================================
// Signup Form Handler
// ========================================
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Get form values
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const phoneNumber = document.getElementById('phoneNumber').value.trim();
        const terms = document.getElementById('terms').checked;

        // Clear previous errors
        clearErrors('signup');

        // Validate
        let hasErrors = false;

        if (firstName.length < 2) {
            showError('firstNameError', 'First name must be at least 2 characters');
            hasErrors = true;
        }

        if (lastName.length < 2) {
            showError('lastNameError', 'Last name must be at least 2 characters');
            hasErrors = true;
        }

        if (!validateEmail(email)) {
            showError('signupEmailError', 'Please enter a valid email address');
            hasErrors = true;
        }

        if (password.length < 6) {
            showError('signupPasswordError', 'Password must be at least 6 characters');
            hasErrors = true;
        }

        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Passwords do not match');
            hasErrors = true;
        }

        if (phoneNumber.length < 10) {
            showError('phoneNumberError', 'Please enter a valid phone number');
            hasErrors = true;
        }

        if (!terms) {
            showError('termsError', 'You must agree to the terms and conditions');
            hasErrors = true;
        }

        if (hasErrors) return;

        // Send signup request
        try {
            const response = await fetch(`${API_BASE_URL}/register/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    first_name: firstName,
                    last_name: lastName,
                    email: email,
                    password: password,
                    password2: password,
                    phone_number: phoneNumber
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Save user data to localStorage
                const userData = {
                    id: data.user.id,
                    firstName: data.user.firstName || data.user.first_name || firstName,
                    lastName: data.user.lastName || data.user.last_name || lastName,
                    email: data.user.email,
                    username: data.user.username,
                    phoneNumber: phoneNumber
                };
                localStorage.setItem('user', JSON.stringify(userData));
                localStorage.setItem('token', data.token || 'dummy-token');

                // Show success message
                alert('Registration successful! Redirecting to dashboard...');

                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            } else {
                showError('signupEmailError', data.error || 'Registration failed. Please try again.');
            }
        } catch (error) {
            console.error('Signup error:', error);
            // For demo purposes, create local user
            localStorage.setItem('user', JSON.stringify({
                id: Date.now(),
                firstName: firstName,
                lastName: lastName,
                email: email,
                username: email.split('@')[0],
                phoneNumber: phoneNumber
            }));
            localStorage.setItem('token', 'demo-token');
            alert('Registration successful! (Demo mode)');
            window.location.href = 'dashboard.html';
        }
    });
}

// ========================================
// Logout Handler
// ========================================
function setupLogoutHandler() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();

            // Clear localStorage
            localStorage.removeItem('user');
            localStorage.removeItem('token');

            // Redirect to home
            alert('Logged out successfully!');
            window.location.href = 'index.html';
        });
    }
}

// Setup logout handler on page load
document.addEventListener('DOMContentLoaded', setupLogoutHandler);

// ========================================
// Check Authentication Status
// ========================================
function checkAuthStatus() {
    const user = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    // Check if trying to access protected page
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'dashboard.html' && (!user || !token)) {
        alert('Please login to access your dashboard');
        window.location.href = 'login.html';
        return;
    }

    // Update navigation will be handled by checkLoginStatus in main.js
    if (typeof checkLoginStatus === 'function') {
        checkLoginStatus();
    }
}

// ========================================
// Load Dashboard Data
// ========================================
function loadDashboardData() {
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    const userData = JSON.parse(user);

    // Update welcome message
    const welcomeMessage = document.querySelector('.page-hero h1');
    if (welcomeMessage) {
        const userName = `${userData.firstName || userData.first_name || ''} ${userData.lastName || userData.last_name || ''}`.trim() || userData.username || 'User';
        welcomeMessage.innerHTML = `Welcome, ${userName}`;
    }

    // Load profile
    const profileContent = document.getElementById('profileContent');
    if (profileContent) {
        profileContent.innerHTML = `
            <div class="profile-item">
                <label>Name</label>
                <span>${userData.firstName || userData.first_name || ''} ${userData.lastName || userData.last_name || ''}</span>
            </div>
            <div class="profile-item">
                <label>Email</label>
                <span>${userData.email || ''}</span>
            </div>
            <div class="profile-item">
                <label>Phone</label>
                <span>${userData.phoneNumber || userData.phone_number || 'Not provided'}</span>
            </div>
        `;
    }

    // Load bookings
    loadBookings();
}

async function loadBookings() {
    const bookingsList = document.getElementById('bookingsList');
    if (!bookingsList) return;

    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/bookings/`, {
            headers: {
                'Authorization': `Token ${token}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            // Handle both paginated and non-paginated responses
            const bookings = data.results || data;
            displayBookings(bookings);
        } else {
            // Load from localStorage as fallback
            const localBookings = localStorage.getItem('bookings');
            if (localBookings) {
                displayBookings(JSON.parse(localBookings));
            } else {
                bookingsList.innerHTML = '<p>No bookings found. <a href="booking.html">Book a trip now!</a></p>';
            }
        }
    } catch (error) {
        console.error('Error loading bookings:', error);
        // Load from localStorage as fallback
        const localBookings = localStorage.getItem('bookings');
        if (localBookings) {
            displayBookings(JSON.parse(localBookings));
        } else {
            bookingsList.innerHTML = '<p>No bookings found. <a href="booking.html">Book a trip now!</a></p>';
        }
    }
}

function displayBookings(bookings) {
    const bookingsList = document.getElementById('bookingsList');
    if (!bookingsList) return;
    
    if (!bookings || bookings.length === 0) {
        bookingsList.innerHTML = `
            <div class="no-bookings">
                <p>No bookings yet. <a href="packages.html">Explore packages</a> to get started!</p>
            </div>
        `;
        return;
    }

    bookingsList.innerHTML = bookings.map(booking => {
        const status = booking.status || 'pending';
        const statusClass = status === 'confirmed' ? 'confirmed' : 
                           status === 'cancelled' ? 'cancelled' : 
                           status === 'completed' ? 'completed' : 'pending';
        
        return `
            <div class="booking-card">
                <div class="booking-header">
                    <h3>${booking.package_name || booking.package?.name || 'Package'}</h3>
                    <span class="status-badge ${statusClass}">${status.charAt(0).toUpperCase() + status.slice(1)}</span>
                </div>
                <div class="booking-details">
                    <div class="booking-detail-item">
                        <strong>Destination:</strong>
                        <span>${booking.destination || booking.package?.destination_name || 'N/A'}</span>
                    </div>
                    <div class="booking-detail-item">
                        <strong>Travel Date:</strong>
                        <span>${formatDate(booking.departure_date) || 'N/A'}</span>
                    </div>
                    <div class="booking-detail-item">
                        <strong>Return Date:</strong>
                        <span>${formatDate(booking.return_date) || 'N/A'}</span>
                    </div>
                    <div class="booking-detail-item">
                        <strong>Number of Travelers:</strong>
                        <span>${booking.travelers || booking.travelers_count || 1}</span>
                    </div>
                    ${booking.total_price ? `
                    <div class="booking-detail-item">
                        <strong>Total Price:</strong>
                        <span class="price">₹${booking.total_price}</span>
                    </div>
                    ` : ''}
                </div>
                ${status !== 'cancelled' ? `
                <div class="booking-actions">
                    <button class="btn btn-danger btn-small" onclick="cancelBooking(${booking.id})">
                        Cancel Booking
                    </button>
                </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

async function cancelBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this booking?')) {
        return;
    }

    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}/cancel/`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Token ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            alert('Booking cancelled successfully!');
            // Reload bookings
            loadBookings();
        } else {
            const error = await response.json();
            alert('Failed to cancel booking: ' + (error.error || 'Unknown error'));
        }
    } catch (error) {
        console.error('Error cancelling booking:', error);
        // For demo purposes, update local storage
        let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings = bookings.map(b => {
            if (b.id === bookingId) {
                b.status = 'cancelled';
            }
            return b;
        });
        localStorage.setItem('bookings', JSON.stringify(bookings));
        alert('Booking cancelled! (Demo mode)');
        loadBookings();
    }
}

// Make cancelBooking available globally
window.cancelBooking = cancelBooking;

// ========================================
// Utility Functions
// ========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearErrors(formType) {
    const errorElements = document.querySelectorAll(`.error-message`);
    errorElements.forEach(el => {
        if (formType === 'login' && el.id.includes('login')) {
            el.textContent = '';
        } else if (formType === 'signup' && (el.id.includes('signup') || el.id.includes('firstName') || el.id.includes('lastName') || el.id.includes('confirm') || el.id.includes('phone') || el.id.includes('terms'))) {
            el.textContent = '';
        }
    });
}

// Initialize dashboard if on dashboard page
if (window.location.pathname.includes('dashboard.html')) {
    document.addEventListener('DOMContentLoaded', loadDashboardData);
}
