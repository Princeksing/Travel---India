// ========================================
// Main JavaScript File - Travel India
// ========================================

// API Base URL - declared in auth.js when available, otherwise define it
if (typeof API_BASE_URL === 'undefined') {
    var API_BASE_URL = 'http://127.0.0.1:8000/api';
}

// ========================================
// Mobile Menu Toggle
// ========================================
document.addEventListener('DOMContentLoaded', function () {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (event) {
        if (mobileMenuToggle && navMenu &&
            !mobileMenuToggle.contains(event.target) &&
            !navMenu.contains(event.target)) {
            navMenu.classList.remove('active');
        }
    });
});

// ========================================
// Sticky Header
// ========================================
window.addEventListener('scroll', function () {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    }
});

// ========================================
// Hero Slider
// ========================================
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');

    if (!slides.length) return;

    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        if (index >= slides.length) currentSlide = 0;
        if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides[currentSlide].classList.add('active');
        if (indicators[currentSlide]) {
            indicators[currentSlide].classList.add('active');
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    }

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => showSlide(index));
    });

    // Auto-slide every 5 seconds
    setInterval(() => showSlide(currentSlide + 1), 5000);
}

// ========================================
// Smooth Scroll
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// Load Destinations
// ========================================
async function loadDestinations() {
    const destinationsGrid = document.getElementById('destinationsGrid');
    if (!destinationsGrid) return;

    try {
        const response = await fetch(`${API_BASE_URL}/destinations/`);
        const data = await response.json();

        // Handle both paginated and non-paginated responses
        const destinations = data.results || data;

        destinationsGrid.innerHTML = '';
        destinations.forEach(dest => {
            const card = createDestinationCard(dest);
            destinationsGrid.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading destinations:', error);
        // Fallback data if API fails
        loadFallbackDestinations();
    }
}

function createDestinationCard(destination) {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.innerHTML = `
        <img src="${destination.image || 'https://via.placeholder.com/400x300?text=Destination'}" alt="${destination.name}">
        <div class="card-content">
            <h3>${destination.name}</h3>
            <p>${destination.description || 'Explore this amazing destination'}</p>
            <div class="card-footer">
                <span class="location">📍 ${destination.location || 'India'}</span>
                <button class="btn btn-primary" onclick="showDestinationModal(${destination.id})">View Details</button>
            </div>
        </div>
    `;
    return card;
}

function loadFallbackDestinations() {
    const fallbackDestinations = [
        { id: 1, name: 'Taj Mahal, Agra', description: 'Iconic white marble mausoleum', location: 'Uttar Pradesh' },
        { id: 2, name: 'Kerala Backwaters', description: 'Serene backwater experiences', location: 'Kerala' },
        { id: 3, name: 'Goa Beaches', description: 'Pristine beaches and vibrant nightlife', location: 'Goa' },
        { id: 4, name: 'Rajasthan Forts', description: 'Majestic forts and palaces', location: 'Rajasthan' },
        { id: 5, name: 'Himalayan Treks', description: 'Adventure in the mountains', location: 'Himalayas' },
        { id: 6, name: 'Varanasi Ghats', description: 'Spiritual journey on the Ganges', location: 'Uttar Pradesh' }
    ];

    const destinationsGrid = document.getElementById('destinationsGrid');
    if (destinationsGrid) {
        destinationsGrid.innerHTML = '';
        fallbackDestinations.forEach(dest => {
            const card = createDestinationCard(dest);
            destinationsGrid.appendChild(card);
        });
    }
}

// ========================================
// Load Packages
// ========================================
async function loadPackages() {
    const packagesGrid = document.getElementById('packagesGrid');
    if (!packagesGrid) return;

    try {
        const response = await fetch(`${API_BASE_URL}/packages/`);
        const data = await response.json();

        // Handle both paginated and non-paginated responses
        const packages = data.results || data;

        packagesGrid.innerHTML = '';
        packages.forEach(pkg => {
            const card = createPackageCard(pkg);
            packagesGrid.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading packages:', error);
        // Fallback data if API fails
        loadFallbackPackages();
    }
}

function createPackageCard(package) {
    const card = document.createElement('div');
    card.className = 'package-card';
    card.innerHTML = `
        <img src="${package.image || 'https://via.placeholder.com/400x300?text=Package'}" alt="${package.name}">
        <div class="card-content">
            <h3>${package.name}</h3>
            <p>${package.description || 'Amazing travel package'}</p>
            <div class="card-footer">
                <div>
                    <div class="price">₹${package.price || 0}</div>
                    <small>${package.duration || '3'} days</small>
                </div>
                <a href="booking.html?package=${package.id}" class="btn btn-primary">Book Now</a>
            </div>
        </div>
    `;
    return card;
}

function loadFallbackPackages() {
    const fallbackPackages = [
        { id: 1, name: 'Golden Triangle Tour', description: 'Delhi, Agra, Jaipur', price: 25000, duration: 5 },
        { id: 2, name: 'Kerala Backwaters', description: 'Houseboat experience', price: 18000, duration: 4 },
        { id: 3, name: 'Goa Beach Paradise', description: 'Relaxing beach vacation', price: 15000, duration: 3 },
        { id: 4, name: 'Himalayan Adventure', description: 'Mountain trekking', price: 35000, duration: 7 },
        { id: 5, name: 'Rajasthan Royal Tour', description: 'Palaces and forts', price: 30000, duration: 6 },
        { id: 6, name: 'Spiritual Journey', description: 'Varanasi and Rishikesh', price: 20000, duration: 5 }
    ];

    const packagesGrid = document.getElementById('packagesGrid');
    if (packagesGrid) {
        packagesGrid.innerHTML = '';
        fallbackPackages.forEach(pkg => {
            const card = createPackageCard(pkg);
            packagesGrid.appendChild(card);
        });
    }
}

// ========================================
// Destination Search & Filter
// ========================================
function initDestinationSearch() {
    const searchInput = document.getElementById('destinationSearch');
    const filterSelect = document.getElementById('destinationFilter');

    if (searchInput) {
        searchInput.addEventListener('input', filterDestinations);
    }

    if (filterSelect) {
        filterSelect.addEventListener('change', filterDestinations);
    }
}

function filterDestinations() {
    const searchTerm = document.getElementById('destinationSearch')?.value.toLowerCase() || '';
    const filterValue = document.getElementById('destinationFilter')?.value || 'all';
    const cards = document.querySelectorAll('.destination-card');

    cards.forEach(card => {
        const name = card.querySelector('h3')?.textContent.toLowerCase() || '';
        const location = card.querySelector('.location')?.textContent.toLowerCase() || '';
        const matchesSearch = name.includes(searchTerm) || location.includes(searchTerm);
        const matchesFilter = filterValue === 'all' || true; // Add region filtering logic if needed

        if (matchesSearch && matchesFilter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ========================================
// Package Sorting
// ========================================
function initPackageSort() {
    const sortSelect = document.getElementById('packageSort');
    if (!sortSelect) return;

    sortSelect.addEventListener('change', function () {
        const sortValue = this.value;
        const packagesGrid = document.getElementById('packagesGrid');
        if (!packagesGrid) return;

        const cards = Array.from(packagesGrid.querySelectorAll('.package-card'));

        cards.sort((a, b) => {
            const priceA = parseInt(a.querySelector('.price')?.textContent.replace('₹', '').replace(',', '') || 0);
            const priceB = parseInt(b.querySelector('.price')?.textContent.replace('₹', '').replace(',', '') || 0);

            switch (sortValue) {
                case 'price-low':
                    return priceA - priceB;
                case 'price-high':
                    return priceB - priceA;
                default:
                    return 0;
            }
        });

        packagesGrid.innerHTML = '';
        cards.forEach(card => packagesGrid.appendChild(card));
    });
}

// ========================================
// Destination Modal
// ========================================
function showDestinationModal(destinationId) {
    const modal = document.getElementById('destinationModal');
    const modalBody = document.getElementById('modalBody');

    if (!modal || !modalBody) return;

    // Fetch destination details (in real app, fetch from API)
    modalBody.innerHTML = `
        <h2>Destination Details</h2>
        <p>Loading destination information...</p>
    `;

    modal.classList.add('active');

    // Add close event listeners
    const closeBtn = document.getElementById('modalClose');
    if (closeBtn) {
        closeBtn.onclick = () => modal.classList.remove('active');
    }

    window.onclick = function (event) {
        if (event.target === modal) {
            modal.classList.remove('active');
        }
    };
}

// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.destination-card, .package-card').forEach(card => {
        observer.observe(card);
    });
}

// ========================================
// Check Login Status and Update Navbar
// ========================================
function checkLoginStatus() {
    const user = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    const navMenu = document.getElementById('navMenu');
    
    if (!navMenu) return;

    // Find login/signup links
    const loginLink = Array.from(navMenu.querySelectorAll('a')).find(a => 
        a.getAttribute('href') === 'login.html' || a.textContent.trim() === 'Login'
    );
    const signupLink = Array.from(navMenu.querySelectorAll('a')).find(a => 
        a.getAttribute('href') === 'signup.html' || a.textContent.trim() === 'Signup'
    );
    
    // Find or create dashboard/logout links
    let dashboardLink = Array.from(navMenu.querySelectorAll('a')).find(a => 
        a.getAttribute('href') === 'dashboard.html' || a.textContent.trim() === 'Dashboard'
    );
    let logoutLink = Array.from(navMenu.querySelectorAll('a')).find(a => 
        a.id === 'logoutBtn' || a.textContent.trim() === 'Logout'
    );

    if (user && token) {
        // User is logged in - hide login/signup, show dashboard/logout
        if (loginLink) {
            loginLink.style.display = 'none';
        }
        if (signupLink) {
            signupLink.style.display = 'none';
        }

        // Create dashboard link if it doesn't exist
        if (!dashboardLink) {
            dashboardLink = document.createElement('a');
            dashboardLink.href = 'dashboard.html';
            dashboardLink.textContent = 'Dashboard';
            const li = document.createElement('li');
            li.appendChild(dashboardLink);
            navMenu.appendChild(li);
        } else {
            dashboardLink.style.display = 'block';
        }

        // Create logout link if it doesn't exist
        if (!logoutLink) {
            logoutLink = document.createElement('a');
            logoutLink.href = '#';
            logoutLink.id = 'logoutBtn';
            logoutLink.textContent = 'Logout';
            logoutLink.addEventListener('click', function(e) {
                e.preventDefault();
                localStorage.removeItem('user');
                localStorage.removeItem('token');
                window.location.href = 'index.html';
            });
            const li = document.createElement('li');
            li.appendChild(logoutLink);
            navMenu.appendChild(li);
        } else {
            logoutLink.style.display = 'block';
        }
    } else {
        // User is not logged in - show login/signup, hide dashboard/logout
        if (loginLink) {
            loginLink.style.display = 'block';
        }
        if (signupLink) {
            signupLink.style.display = 'block';
        }
        if (dashboardLink) {
            dashboardLink.style.display = 'none';
        }
        if (logoutLink) {
            logoutLink.style.display = 'none';
        }
    }
}

// ========================================
// Load Package Details
// ========================================
async function loadPackageDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const packageId = urlParams.get('package');
    
    if (!packageId) {
        document.body.innerHTML = '<h1>Package not found</h1><a href="packages.html">Back to Packages</a>';
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/packages/${packageId}/`);
        if (!response.ok) throw new Error('Package not found');
        
        const package = await response.json();
        displayPackageDetails(package);
    } catch (error) {
        console.error('Error loading package:', error);
        document.querySelector('.package-details-container')?.remove();
        document.body.innerHTML += '<div class="container"><h1>Package not found</h1><a href="packages.html">Back to Packages</a></div>';
    }
}

function displayPackageDetails(package) {
    const container = document.querySelector('.package-details-container');
    if (!container) return;

    // Update page title
    document.title = `${package.name} - Travel India`;

    // Display package details
    const detailsHTML = `
        <div class="package-details-header">
            <h1>${package.name}</h1>
            <p class="package-location">📍 ${package.destination_name || package.destination_location || 'India'}</p>
        </div>
        
        <div class="package-details-content">
            <div class="package-image-gallery" id="packageImageGallery">
                ${createImageGallery(package)}
            </div>
            
            <div class="package-info">
                <div class="package-description">
                    <h2>About This Package</h2>
                    <p>${package.description || 'Experience an amazing journey with this travel package.'}</p>
                </div>
                
                <div class="package-details-grid">
                    <div class="detail-item">
                        <strong>Duration:</strong>
                        <span>${package.duration || 'N/A'} days</span>
                    </div>
                    <div class="detail-item">
                        <strong>Price:</strong>
                        <span class="price">₹${package.price || 0}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Destination:</strong>
                        <span>${package.destination_name || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Status:</strong>
                        <span class="status-badge ${package.available ? 'available' : 'unavailable'}">
                            ${package.available ? 'Available' : 'Unavailable'}
                        </span>
                    </div>
                </div>
                
                <div class="package-facilities">
                    <h3>What's Included</h3>
                    <ul class="facilities-list">
                        <li>✓ Hotel Accommodation</li>
                        <li>✓ Transportation</li>
                        <li>✓ Professional Guide</li>
                        <li>✓ Meals (Breakfast & Dinner)</li>
                        <li>✓ Sightseeing Tours</li>
                    </ul>
                </div>
                
                <div class="package-actions">
                    <a href="booking.html?package=${package.id}" class="btn btn-primary btn-large">Book Now</a>
                    <a href="packages.html" class="btn btn-secondary">Back to Packages</a>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = detailsHTML;
    initImageGallery();
}

function createImageGallery(package) {
    // Try to get images from package or use fallback
    const images = package.images || [];
    const destinationName = (package.destination_name || 'default').toLowerCase().replace(/\s+/g, '-');
    
    // If no images in package, use fallback images
    if (images.length === 0) {
        const fallbackImages = [
            `images/destinations/${destinationName}/1.jpg`,
            `images/destinations/${destinationName}/2.jpg`,
            `images/destinations/${destinationName}/3.jpg`,
            `images/destinations/${destinationName}/4.jpg`,
            `images/destinations/${destinationName}/5.jpg`
        ];
        
        return `
            <div class="gallery-main">
                <img src="${package.image || 'https://via.placeholder.com/800x500?text=' + encodeURIComponent(package.name)}" 
                     alt="${package.name}" id="mainGalleryImage">
            </div>
            <div class="gallery-thumbnails">
                ${fallbackImages.map((img, idx) => `
                    <img src="${img}" 
                         alt="${package.name} ${idx + 1}" 
                         class="gallery-thumb ${idx === 0 ? 'active' : ''}"
                         onerror="this.src='https://via.placeholder.com/200x150?text=Image+${idx + 1}'"
                         onclick="changeGalleryImage('${img}')">
                `).join('')}
            </div>
        `;
    }
    
    return `
        <div class="gallery-main">
            <img src="${images[0] || package.image || 'https://via.placeholder.com/800x500'}" 
                 alt="${package.name}" id="mainGalleryImage">
        </div>
        <div class="gallery-thumbnails">
            ${images.map((img, idx) => `
                <img src="${img}" 
                     alt="${package.name} ${idx + 1}" 
                     class="gallery-thumb ${idx === 0 ? 'active' : ''}"
                     onclick="changeGalleryImage('${img}')">
            `).join('')}
        </div>
    `;
}

function changeGalleryImage(imageSrc) {
    const mainImage = document.getElementById('mainGalleryImage');
    if (mainImage) {
        mainImage.src = imageSrc;
    }
    
    // Update active thumbnail
    document.querySelectorAll('.gallery-thumb').forEach(thumb => {
        thumb.classList.remove('active');
        if (thumb.src === imageSrc || thumb.getAttribute('src') === imageSrc) {
            thumb.classList.add('active');
        }
    });
}

function initImageGallery() {
    const thumbs = document.querySelectorAll('.gallery-thumb');
    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            thumbs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// ========================================
// Enhanced Destination Modal
// ========================================
async function showDestinationModal(destinationId) {
    const modal = document.getElementById('destinationModal');
    const modalBody = document.getElementById('modalBody');

    if (!modal || !modalBody) return;

    modalBody.innerHTML = '<div class="loading-spinner">Loading destination information...</div>';
    modal.classList.add('active');

    try {
        const response = await fetch(`${API_BASE_URL}/destinations/${destinationId}/`);
        if (!response.ok) throw new Error('Destination not found');
        
        const destination = await response.json();
        
        modalBody.innerHTML = `
            <h2>${destination.name}</h2>
            <div class="destination-modal-content">
                <img src="${destination.image || 'https://via.placeholder.com/600x400'}" 
                     alt="${destination.name}" class="destination-modal-image">
                <div class="destination-modal-info">
                    <p class="location">📍 ${destination.location}</p>
                    <p class="description">${destination.description}</p>
                    <div class="destination-details">
                        <h3>Why Visit ${destination.name}?</h3>
                        <p>${destination.description}</p>
                        <h3>Best Time to Visit</h3>
                        <p>Year-round destination with pleasant weather throughout the year.</p>
                        <h3>Popular Places</h3>
                        <ul>
                            <li>Historic landmarks</li>
                            <li>Cultural sites</li>
                            <li>Natural attractions</li>
                            <li>Local markets</li>
                        </ul>
                    </div>
                    <div class="destination-images">
                        <h3>Gallery</h3>
                        <div class="destination-gallery-grid">
                            ${Array.from({length: 6}, (_, i) => `
                                <img src="${destination.image || 'https://via.placeholder.com/200x150?text=Image+' + (i+1)}" 
                                     alt="${destination.name} ${i+1}">
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        console.error('Error loading destination:', error);
        modalBody.innerHTML = `
            <h2>Destination Details</h2>
            <p>Unable to load destination information. Please try again later.</p>
        `;
    }

    // Add close event listeners
    const closeBtn = document.getElementById('modalClose');
    if (closeBtn) {
        closeBtn.onclick = () => modal.classList.remove('active');
    }

    window.onclick = function (event) {
        if (event.target === modal) {
            modal.classList.remove('active');
        }
    };
}

// ========================================
// Update Package Card to include View Details
// ========================================
function createPackageCard(package) {
    const card = document.createElement('div');
    card.className = 'package-card';
    card.innerHTML = `
        <img src="${package.image || 'https://via.placeholder.com/400x300?text=Package'}" alt="${package.name}">
        <div class="card-content">
            <h3>${package.name}</h3>
            <p>${package.description || 'Amazing travel package'}</p>
            <div class="card-footer">
                <div>
                    <div class="price">₹${package.price || 0}</div>
                    <small>${package.duration || '3'} days</small>
                </div>
                <div class="card-actions">
                    <a href="package-details.html?package=${package.id}" class="btn btn-secondary btn-small">View Details</a>
                    <a href="booking.html?package=${package.id}" class="btn btn-primary btn-small">Book Now</a>
                </div>
            </div>
        </div>
    `;
    return card;
}

// ========================================
// Initialize on Page Load
// ========================================
document.addEventListener('DOMContentLoaded', function () {
    initHeroSlider();
    initScrollAnimations();
    checkLoginStatus(); // Update navbar based on login status

    // Load data based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    if (currentPage === 'index.html' || currentPage === '') {
        loadDestinations();
        loadPackages();
    } else if (currentPage === 'destinations.html') {
        loadDestinations();
        initDestinationSearch();
    } else if (currentPage === 'packages.html') {
        loadPackages();
        initPackageSort();
    } else if (currentPage === 'package-details.html') {
        loadPackageDetails();
    }
});


