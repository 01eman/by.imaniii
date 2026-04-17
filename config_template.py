# Configuration Template for by.imaniii Beauty Booking Website
# Copy this file to config.py and modify values as needed

# Flask Configuration
SECRET_KEY = 'your-secret-key-change-this-in-production'
DEBUG = True
HOST = 'localhost'
PORT = 5000

# Database
DATABASE = 'bookings.db'
DATABASE_TIMEOUT = 5.0

# File Upload
UPLOAD_FOLDER = 'uploads'
MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB
ALLOWED_EXTENSIONS = {'pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'}

# Business Information
BUSINESS_NAME = 'by.imaniii'
BUSINESS_EMAIL = 'fatimamarshal94@gmail.com'
BUSINESS_PHONE = '+234 813-852-6796'
BUSINESS_LOCATION = 'Your Location'

# Bank Details (Update with your actual bank info)
BANK_NAME = 'Guaranty Trust Bank (GTB)'
ACCOUNT_NAME = 'by.imaniii'
ACCOUNT_NUMBER = '0000000000'

# Services (can be extended)
SERVICES = {
    'soft_glam': {
        'name': 'Soft Glam Makeup',
        'icon': '✨',
        'duration': '1-1.5 hours',
        'description': 'Enhance your natural beauty with our signature soft glam look.'
    },
    'bridal': {
        'name': 'Bridal Makeup',
        'icon': '👰',
        'duration': '1.5-2 hours',
        'description': 'Make your special day unforgettable with our exquisite bridal makeup.'
    }
}

# Available Time Slots
TIME_SLOTS = [
    '9:00 AM',
    '12:00 PM',
    '3:00 PM',
    '6:00 PM'
]

# Location Options
LOCATIONS = {
    'home': 'Home Service',
    'studio': 'Studio Appointment'
}

# Payment Methods
PAYMENT_METHODS = {
    'bank_transfer': {
        'name': 'Bank Transfer',
        'icon': '🏦',
        'requires_proof': True
    },
    'cash': {
        'name': 'Cash on Arrival',
        'icon': '💵',
        'requires_proof': False
    }
}

# Email Configuration (Optional - for future email notifications)
MAIL_SERVER = 'smtp.gmail.com'
MAIL_PORT = 587
MAIL_USE_TLS = True
MAIL_USERNAME = 'your-email@gmail.com'
MAIL_PASSWORD = 'your-app-password'

# Logging
LOG_FILE = 'app.log'
LOG_LEVEL = 'INFO'

# Session Configuration
PERMANENT_SESSION_LIFETIME = 86400  # 24 hours
SESSION_COOKIE_SECURE = False  # Set to True in production with HTTPS
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SAMESITE = 'Lax'

# Social Media (Optional - for footer links)
SOCIAL_MEDIA = {
    'instagram': 'https://instagram.com/byimaniii',
    'facebook': 'https://facebook.com/byimaniii',
    'tiktok': 'https://tiktok.com/@byimaniii'
}
