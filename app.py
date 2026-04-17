from flask import Flask, render_template, request, redirect, url_for, session, flash
from werkzeug.utils import secure_filename
import sqlite3
import os
from datetime import datetime
import re

app = Flask(__name__)
app.secret_key = 'your-secret-key-change-this'
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Allowed file extensions for payment proofs
ALLOWED_EXTENSIONS = {'pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'}

# Database setup
DATABASE = 'bookings.db'

def get_db():
    """Get database connection"""
    db = sqlite3.connect(DATABASE)
    db.row_factory = sqlite3.Row
    return db

def init_db():
    """Initialize database with bookings table"""
    db = get_db()
    cursor = db.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT NOT NULL,
            email TEXT,
            service TEXT NOT NULL,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            location TEXT NOT NULL,
            address TEXT,
            payment_method TEXT NOT NULL,
            payment_proof TEXT,
            status TEXT DEFAULT 'Pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    db.commit()
    db.close()

def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def validate_phone(phone):
    """Validate phone number"""
    # Remove common separators
    phone = re.sub(r'[\s\-\(\)]+', '', phone)
    # Check if it's a valid phone number (11 digits for Nigeria or 10+ digits)
    return len(phone) >= 10 and phone.isdigit()

def validate_email(email):
    """Validate email format"""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

# Initialize database on app startup
init_db()

@app.route('/')
def home():
    """Home page"""
    return render_template('index.html')

@app.route('/booking')
def booking():
    """Booking form page"""
    return render_template('booking.html')

@app.route('/submit-booking', methods=['POST'])
def submit_booking():
    """Handle booking form submission"""
    try:
        # Get form data
        name = request.form.get('name', '').strip()
        phone = request.form.get('phone', '').strip()
        email = request.form.get('email', '').strip()
        service = request.form.get('service', '').strip()
        date = request.form.get('date', '').strip()
        time = request.form.get('time', '').strip()
        location = request.form.get('location', '').strip()
        address = request.form.get('address', '').strip()
        payment_method = request.form.get('payment_method', '').strip()
        
        # Validate required fields
        if not all([name, phone, service, date, time, location, payment_method]):
            flash('Please fill all required fields', 'error')
            return redirect(url_for('booking'))
        
        # Validate phone number
        if not validate_phone(phone):
            flash('Please enter a valid phone number', 'error')
            return redirect(url_for('booking'))
        
        # Validate email if provided
        if email and not validate_email(email):
            flash('Please enter a valid email address', 'error')
            return redirect(url_for('booking'))
        
        # Validate address if home service is selected
        if location == 'home' and not address:
            flash('Please provide your address for home service', 'error')
            return redirect(url_for('booking'))
        
        # Handle payment proof file
        payment_proof_path = None
        if payment_method == 'bank_transfer':
            if 'payment_proof' not in request.files:
                flash('Please upload payment proof for bank transfer', 'error')
                return redirect(url_for('booking'))
            
            file = request.files['payment_proof']
            if file.filename == '':
                flash('No file selected for payment proof', 'error')
                return redirect(url_for('booking'))
            
            if not allowed_file(file.filename):
                flash('Invalid file type. Allowed types: pdf, jpg, png, doc, docx', 'error')
                return redirect(url_for('booking'))
            
            # Save file
            filename = secure_filename(file.filename)
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S_')
            filename = timestamp + filename
            if not os.path.exists(app.config['UPLOAD_FOLDER']):
                os.makedirs(app.config['UPLOAD_FOLDER'])
            file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
            payment_proof_path = filename
        
        # Save to database
        db = get_db()
        cursor = db.cursor()
        cursor.execute('''
            INSERT INTO bookings 
            (name, phone, email, service, date, time, location, address, payment_method, payment_proof, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (name, phone, email if email else None, service, date, time, location, 
              address if location == 'home' else None, payment_method, payment_proof_path, 'Pending'))
        
        booking_id = cursor.lastrowid
        db.commit()
        db.close()
        
        # Store booking info in session for confirmation page
        session['booking_name'] = name
        session['booking_id'] = booking_id
        session['booking_date'] = date
        session['booking_time'] = time
        session['booking_service'] = service
        
        flash('Booking submitted successfully!', 'success')
        return redirect(url_for('success'))
    
    except Exception as e:
        flash(f'An error occurred: {str(e)}', 'error')
        return redirect(url_for('booking'))

@app.route('/success')
def success():
    """Confirmation page after successful booking"""
    if 'booking_name' not in session:
        flash('No booking found', 'error')
        return redirect(url_for('home'))
    
    booking_info = {
        'name': session.get('booking_name'),
        'booking_id': session.get('booking_id'),
        'date': session.get('booking_date'),
        'time': session.get('booking_time'),
        'service': session.get('booking_service')
    }
    
    return render_template('success.html', booking=booking_info)

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return render_template('index.html'), 404

@app.errorhandler(500)
def server_error(error):
    """Handle 500 errors"""
    flash('An error occurred. Please try again.', 'error')
    return redirect(url_for('home')), 500

if __name__ == '__main__':
    # Ensure upload folder exists
    if not os.path.exists('uploads'):
        os.makedirs('uploads')
    
    # Run Flask app
    app.run(debug=True, host='localhost', port=5000)

