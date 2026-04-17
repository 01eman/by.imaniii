/**
 * by.imaniii - Modern Beauty Booking Website
 * Frontend JavaScript Logic
 */

// ============================================
// DOM ELEMENTS
// ============================================

const bookingForm = document.getElementById('bookingForm');
const homeServiceRadio = document.getElementById('homeService');
const studioServiceRadio = document.getElementById('studioService');
const addressGroup = document.getElementById('addressGroup');
const bankTransferRadio = document.getElementById('bankTransfer');
const cashRadio = document.getElementById('cash');
const bankDetailsGroup = document.getElementById('bankDetailsGroup');
const cashMessageGroup = document.getElementById('cashMessageGroup');
const dateInput = document.getElementById('date');
const serviceRadios = document.querySelectorAll('input[name="service"]');
const timeSelect = document.getElementById('time');
const locationRadios = document.querySelectorAll('input[name="location"]');
const flashContainer = document.getElementById('flashContainer');

// ============================================
// FLASH MESSAGES FROM FLASK
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Display any flash messages from Flask
    displayFlashMessages();
    
    // Set minimum date to today
    setMinimumDate();
    
    // Initialize form listeners
    initializeFormListeners();
    
    // Initialize summary updates
    initializeSummaryUpdates();
});

/**
 * Display flash messages from Flask in the UI
 */
function displayFlashMessages() {
    const flashes = document.querySelectorAll('.flashes');
    
    if (flashes.length === 0) {
        // Check for inline flash messages in data attributes
        const pageMessages = document.documentElement.dataset.flashes;
        if (!pageMessages) return;
        
        try {
            const messages = JSON.parse(pageMessages);
            messages.forEach(msg => {
                showFlashMessage(msg.message, msg.category);
            });
        } catch (e) {
            console.log('No flash messages to display');
        }
    } else {
        flashes.forEach(flashDiv => {
            const message = flashDiv.textContent;
            const category = flashDiv.className.split(' ').pop();
            showFlashMessage(message, category);
        });
    }
}

/**
 * Show a flash message notification
 * @param {string} message - The message text
 * @param {string} category - The message category (success, error, info)
 */
function showFlashMessage(message, category = 'success') {
    if (!message) return;
    
    const flashDiv = document.createElement('div');
    flashDiv.className = `flash-message flash-${category}`;
    flashDiv.textContent = message;
    
    flashContainer.appendChild(flashDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        flashDiv.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => flashDiv.remove(), 300);
    }, 5000);
}

// Add the slideOutRight animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// FORM FUNCTIONALITY
// ============================================

/**
 * Toggle address field visibility based on location selection
 */
function toggleAddress() {
    const isHomeService = document.getElementById('homeService').checked;
    
    if (isHomeService) {
        addressGroup.classList.remove('hidden');
        document.getElementById('address').required = true;
    } else {
        addressGroup.classList.add('hidden');
        document.getElementById('address').required = false;
        document.getElementById('address').value = '';
    }
}

/**
 * Toggle payment method UI (bank details vs cash message)
 */
function togglePaymentProof() {
    const isBankTransfer = document.getElementById('bankTransfer').checked;
    
    if (isBankTransfer) {
        bankDetailsGroup.classList.remove('hidden');
        cashMessageGroup.classList.add('hidden');
        document.getElementById('paymentProof').required = true;
    } else {
        bankDetailsGroup.classList.add('hidden');
        cashMessageGroup.classList.remove('hidden');
        document.getElementById('paymentProof').required = false;
        document.getElementById('paymentProof').value = '';
    }
}

// ============================================
// DATE VALIDATION
// ============================================

/**
 * Set minimum date to today to prevent booking past dates
 */
function setMinimumDate() {
    if (!dateInput) return;
    
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const minDate = `${yyyy}-${mm}-${dd}`;
    
    dateInput.setAttribute('min', minDate);
    
    // Add validation on change
    dateInput.addEventListener('change', function() {
        const selectedDate = new Date(this.value);
        const minDateObj = new Date(minDate);
        
        if (selectedDate < minDateObj) {
            showFlashMessage('Please select a future date', 'error');
            this.value = '';
        }
    });
}

// ============================================
// BOOKING SUMMARY
// ============================================

/**
 * Initialize listeners for form updates to sync with booking summary
 */
function initializeSummaryUpdates() {
    // Service updates
    serviceRadios.forEach(radio => {
        radio.addEventListener('change', updateServiceSummary);
    });
    
    // Date updates
    if (dateInput) {
        dateInput.addEventListener('change', updateDateSummary);
    }
    
    // Time updates
    if (timeSelect) {
        timeSelect.addEventListener('change', updateTimeSummary);
    }
    
    // Location updates
    locationRadios.forEach(radio => {
        radio.addEventListener('change', updateLocationSummary);
    });
}

/**
 * Update service in booking summary
 */
function updateServiceSummary() {
    const selected = document.querySelector('input[name="service"]:checked');
    const summaryService = document.getElementById('summaryService');
    
    if (selected && summaryService) {
        const serviceLabel = selected.nextElementSibling.querySelector('.service-text').textContent;
        summaryService.textContent = serviceLabel;
    }
}

/**
 * Update date in booking summary
 */
function updateDateSummary() {
    const summaryDate = document.getElementById('summaryDate');
    
    if (dateInput && summaryDate) {
        if (dateInput.value) {
            const dateObj = new Date(dateInput.value);
            const formattedDate = dateObj.toLocaleDateString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
            summaryDate.textContent = formattedDate;
        } else {
            summaryDate.textContent = '-';
        }
    }
}

/**
 * Update time in booking summary
 */
function updateTimeSummary() {
    const summaryTime = document.getElementById('summaryTime');
    
    if (timeSelect && summaryTime) {
        summaryTime.textContent = timeSelect.value || '-';
    }
}

/**
 * Update location in booking summary
 */
function updateLocationSummary() {
    const selected = document.querySelector('input[name="location"]:checked');
    const summaryLocation = document.getElementById('summaryLocation');
    
    if (selected && summaryLocation) {
        const locationLabel = selected.nextElementSibling.querySelector('.location-text').textContent;
        summaryLocation.textContent = locationLabel;
    }
}

// ============================================
// FORM INITIALIZATION
// ============================================

/**
 * Initialize all form event listeners
 */
function initializeFormListeners() {
    // Add event listeners to location radios for address toggle
    if (homeServiceRadio && studioServiceRadio) {
        homeServiceRadio.addEventListener('change', toggleAddress);
        studioServiceRadio.addEventListener('change', toggleAddress);
    }
    
    // Add event listeners to payment method radios
    if (bankTransferRadio && cashRadio) {
        bankTransferRadio.addEventListener('change', togglePaymentProof);
        cashRadio.addEventListener('change', togglePaymentProof);
    }
    
    // Form submission validation
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            if (!validateForm()) {
                e.preventDefault();
            }
        });
    }
    
    // File input visual feedback
    const fileInput = document.getElementById('paymentProof');
    if (fileInput) {
        fileInput.addEventListener('change', handleFileSelected);
    }
}

// ============================================
// FORM VALIDATION
// ============================================

/**
 * Validate the entire booking form
 */
function validateForm() {
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const service = document.querySelector('input[name="service"]:checked');
    const date = dateInput.value;
    const time = timeSelect.value;
    const location = document.querySelector('input[name="location"]:checked');
    const paymentMethod = document.querySelector('input[name="payment_method"]:checked');
    
    // Validate required fields
    if (!name) {
        showFlashMessage('Please enter your full name', 'error');
        return false;
    }
    
    if (!phone) {
        showFlashMessage('Please enter your phone number', 'error');
        return false;
    }
    
    // Validate phone format (at least 10 digits)
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
        showFlashMessage('Please enter a valid phone number (at least 10 digits)', 'error');
        return false;
    }
    
    // Validate email if provided
    if (email && !isValidEmail(email)) {
        showFlashMessage('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!service) {
        showFlashMessage('Please select a service', 'error');
        return false;
    }
    
    if (!date) {
        showFlashMessage('Please select a booking date', 'error');
        return false;
    }
    
    if (!time) {
        showFlashMessage('Please select a time slot', 'error');
        return false;
    }
    
    if (!location) {
        showFlashMessage('Please select a service location', 'error');
        return false;
    }
    
    // Validate address for home service
    if (location.value === 'home') {
        const address = document.getElementById('address').value.trim();
        if (!address) {
            showFlashMessage('Please provide your address for home service', 'error');
            return false;
        }
    }
    
    if (!paymentMethod) {
        showFlashMessage('Please select a payment method', 'error');
        return false;
    }
    
    // Validate payment proof for bank transfer
    if (paymentMethod.value === 'bank_transfer') {
        const fileInput = document.getElementById('paymentProof');
        if (!fileInput.files || !fileInput.files[0]) {
            showFlashMessage('Please upload payment proof for bank transfer', 'error');
            return false;
        }
        
        const file = fileInput.files[0];
        const allowedExtensions = ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'];
        const fileExtension = file.name.split('.').pop().toLowerCase();
        
        if (!allowedExtensions.includes(fileExtension)) {
            showFlashMessage('Invalid file type. Allowed: PDF, JPG, PNG, DOC, DOCX', 'error');
            return false;
        }
        
        // Check file size (max 16MB)
        const maxSize = 16 * 1024 * 1024;
        if (file.size > maxSize) {
            showFlashMessage('File size exceeds 16MB limit', 'error');
            return false;
        }
    }
    
    return true;
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Handle file selection for payment proof
 */
function handleFileSelected() {
    const fileInput = document.getElementById('paymentProof');
    const fileLabel = fileInput.nextElementSibling;
    
    if (fileInput.files && fileInput.files[0]) {
        const fileName = fileInput.files[0].name;
        const uploadText = fileLabel.querySelector('.upload-text');
        if (uploadText) {
            uploadText.textContent = `✓ ${fileName}`;
            uploadText.style.color = '#4CAF50';
        }
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format phone number as user types (optional enhancement)
 */
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.length > 11) {
        value = value.slice(0, 11);
    }
    
    // Format: +234 or 080 format
    if (value.startsWith('234')) {
        value = '+' + value;
    } else if (value.startsWith('0')) {
        value = value;
    }
    
    input.value = value;
}

// Add phone number formatting if needed
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('blur', function() {
        formatPhoneNumber(this);
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for anchor links
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

window.addEventListener('load', function() {
    // Ensure conditional fields are properly hidden on page load
    if (bookingForm) {
        const homeServiceChecked = document.getElementById('homeService')?.checked;
        const bankTransferChecked = document.getElementById('bankTransfer')?.checked;
        
        if (!homeServiceChecked && addressGroup) {
            addressGroup.classList.add('hidden');
        }
        
        if (!bankTransferChecked && bankDetailsGroup) {
            bankDetailsGroup.classList.add('hidden');
        }
        
        if (!bankTransferChecked && cashMessageGroup) {
            cashMessageGroup.classList.add('hidden');
        }
    }
});
