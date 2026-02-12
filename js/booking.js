// ========================================
// Booking JavaScript - Travel India
// ========================================

// API_BASE_URL is declared in auth.js

// ========================================
// Initialize Booking Page
// ========================================
document.addEventListener('DOMContentLoaded', function () {
    loadPackagesForBooking();
    setupDateValidation();
    setupFormValidation();
});

// ========================================
// Load Packages for Booking Form
// ========================================
async function loadPackagesForBooking() {
    const packageSelect = document.getElementById('package');
    if (!packageSelect) return;

    try {
        const response = await fetch(`${API_BASE_URL}/packages/`);
        const data = await response.json();

        // Handle both paginated and non-paginated responses
        const packages = data.results || data;

        packages.forEach(pkg => {
            const option = document.createElement('option');
            option.value = pkg.id;
            option.textContent = `${pkg.name} - ₹${pkg.price} (${pkg.duration} days)`;
            packageSelect.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading packages:', error);
        // Fallback packages
        const fallbackPackages = [
            { id: 1, name: 'Golden Triangle Tour', price: 25000, duration: 5 },
            { id: 2, name: 'Kerala Backwaters', price: 18000, duration: 4 },
            { id: 3, name: 'Goa Beach Paradise', price: 15000, duration: 3 },
            { id: 4, name: 'Himalayan Adventure', price: 35000, duration: 7 },
            { id: 5, name: 'Rajasthan Royal Tour', price: 30000, duration: 6 },
            { id: 6, name: 'Spiritual Journey', price: 20000, duration: 5 }
        ];

        fallbackPackages.forEach(pkg => {
            const option = document.createElement('option');
            option.value = pkg.id;
            option.textContent = `${pkg.name} - ₹${pkg.price} (${pkg.duration} days)`;
            packageSelect.appendChild(option);
        });
    }

    // Check if package ID is in URL
    const urlParams = new URLSearchParams(window.location.search);
    const packageId = urlParams.get('package');
    if (packageId) {
        packageSelect.value = packageId;
    }
}

// ========================================
// Date Validation
// ========================================
function setupDateValidation() {
    const departureDateInput = document.getElementById('departureDate');
    const returnDateInput = document.getElementById('returnDate');

    if (!departureDateInput || !returnDateInput) return;

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    departureDateInput.setAttribute('min', today);

    departureDateInput.addEventListener('change', function () {
        const departureDate = new Date(this.value);
        const minReturnDate = new Date(departureDate);
        minReturnDate.setDate(minReturnDate.getDate() + 1);

        returnDateInput.setAttribute('min', minReturnDate.toISOString().split('T')[0]);

        // If return date is before departure date, clear it
        if (returnDateInput.value && new Date(returnDateInput.value) <= departureDate) {
            returnDateInput.value = '';
        }
    });
}

// ========================================
// Form Validation
// ========================================
function setupFormValidation() {
    const bookingForm = document.getElementById('bookingForm');
    if (!bookingForm) return;

    bookingForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Clear previous errors
        clearErrors();

        // Get form values
        const packageId = document.getElementById('package').value;
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const travelers = parseInt(document.getElementById('travelers').value);
        const departureDate = document.getElementById('departureDate').value;
        const returnDate = document.getElementById('returnDate').value;
        const specialRequests = document.getElementById('specialRequests').value.trim();

        // Validate
        let hasErrors = false;

        if (!packageId) {
            showError('packageError', 'Please select a package');
            hasErrors = true;
        }

        if (fullName.length < 3) {
            showError('fullNameError', 'Full name must be at least 3 characters');
            hasErrors = true;
        }

        if (!validateEmail(email)) {
            showError('emailError', 'Please enter a valid email address');
            hasErrors = true;
        }

        if (phone.length < 10) {
            showError('phoneError', 'Please enter a valid phone number');
            hasErrors = true;
        }

        if (travelers < 1 || travelers > 20) {
            showError('travelersError', 'Number of travelers must be between 1 and 20');
            hasErrors = true;
        }

        if (!departureDate) {
            showError('departureDateError', 'Please select a departure date');
            hasErrors = true;
        }

        if (!returnDate) {
            showError('returnDateError', 'Please select a return date');
            hasErrors = true;
        }

        if (departureDate && returnDate) {
            const depDate = new Date(departureDate);
            const retDate = new Date(returnDate);
            if (retDate <= depDate) {
                showError('returnDateError', 'Return date must be after departure date');
                hasErrors = true;
            }
        }

        if (hasErrors) return;

        // Check if user is logged in
        const user = localStorage.getItem('user');
        if (!user) {
            alert('Please login to make a booking. Redirecting to login page...');
            window.location.href = 'login.html';
            return;
        }

        // Submit booking
        await submitBooking({
            package: packageId,
            full_name: fullName,
            email: email,
            phone: phone,
            travelers: travelers,
            departure_date: departureDate,
            return_date: returnDate,
            special_requests: specialRequests
        });
    });
}

// ========================================
// Submit Booking
// ========================================
async function submitBooking(bookingData) {
    try {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user'));

        const response = await fetch(`${API_BASE_URL}/bookings/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`
            },
            body: JSON.stringify({
                ...bookingData,
                user: user.id
            })
        });

        if (response.ok) {
            const booking = await response.json();

            // Save to localStorage as fallback
            let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
            bookings.push(booking);
            localStorage.setItem('bookings', JSON.stringify(bookings));

            // Show confirmation modal
            showBookingConfirmation(booking);
        } else {
            const error = await response.json();

            // Handle Django REST Framework validation errors
            let errorMessage = 'Booking failed:\n';
            if (typeof error === 'object') {
                // Check for field-specific errors
                for (const [field, messages] of Object.entries(error)) {
                    if (Array.isArray(messages)) {
                        errorMessage += `${field}: ${messages.join(', ')}\n`;
                    } else {
                        errorMessage += `${field}: ${messages}\n`;
                    }
                }
            } else {
                errorMessage += error || 'Please try again';
            }

            alert(errorMessage.trim());
        }
    } catch (error) {
        console.error('Booking error:', error);
        // For demo purposes, create booking locally
        const booking = {
            id: Date.now(),
            ...bookingData,
            status: 'Confirmed',
            created_at: new Date().toISOString()
        };

        // Save to localStorage
        let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings.push(booking);
        localStorage.setItem('bookings', JSON.stringify(bookings));

        showBookingConfirmation(booking);
    }
}

// ========================================
// Show Booking Confirmation
// ========================================
function showBookingConfirmation(booking) {
    const modal = document.getElementById('bookingModal');
    const modalBody = document.getElementById('bookingModalBody');
    const bookingDetails = document.getElementById('bookingDetails');

    if (!modal || !modalBody) return;

    const packageSelect = document.getElementById('package');
    const selectedPackage = packageSelect.options[packageSelect.selectedIndex]?.text || 'Package';

    bookingDetails.innerHTML = `
        <p><strong>Package:</strong> ${selectedPackage}</p>
        <p><strong>Travelers:</strong> ${booking.travelers || booking.travelers_count}</p>
        <p><strong>Departure Date:</strong> ${booking.departure_date || booking.departureDate}</p>
        <p><strong>Return Date:</strong> ${booking.return_date || booking.returnDate}</p>
        <p><strong>Status:</strong> ${booking.status || 'Confirmed'}</p>
        <p><strong>Booking ID:</strong> ${booking.id || booking.booking_id}</p>
    `;

    modal.classList.add('active');

    // Close modal handlers
    const closeBtn = document.getElementById('bookingModalClose');
    const closeBookingModal = document.getElementById('closeBookingModal');
    const viewDashboardBtn = document.getElementById('viewDashboardBtn');

    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.classList.remove('active');
            // Reset form
            document.getElementById('bookingForm').reset();
        };
    }

    if (closeBookingModal) {
        closeBookingModal.onclick = () => {
            modal.classList.remove('active');
            // Reset form for next booking
            document.getElementById('bookingForm').reset();
        };
    }

    if (viewDashboardBtn) {
        viewDashboardBtn.onclick = () => {
            window.location.href = 'dashboard.html';
        };
    }

    window.onclick = function (event) {
        if (event.target === modal) {
            modal.classList.remove('active');
        }
    };
}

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

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
}
