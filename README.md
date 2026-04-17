# by.imaniii - Beauty Booking Website

A modern, responsive booking website for a professional beauty brand with elegant design and full booking management system.

## 🌟 Features

✨ **Modern Design**
- Elegant, minimal, and feminine design
- Color scheme: Nude, Blush Pink, White with Gold accents
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)

📱 **Service Management**
- Soft Glam Makeup
- Bridal Makeup
- Party Glam Makeup
- Natural Glow
- Easy service selection with visual cards

📅 **Booking System**
- Calendar date picker (prevents past dates)
- Time slot selection (4 available slots)
- Location selection (Home Service or Studio)
- Conditional address field for home service

💳 **Payment Methods**
- Bank Transfer with account details display
- File upload for payment proof
- Cash on Arrival option
- Payment validation

📊 **Database**
- SQLite database for persistent storage
- Complete booking records
- Booking status tracking (Pending/Confirmed)

🔐 **Validation & Security**
- Phone number validation
- Email format validation
- File upload validation (type and size)
- Required field validation
- Secure file handling

## 📋 Project Structure

```
BY.IMANIII WEBSITE/
├── app.py                          # Flask backend
├── requirements.txt                # Python dependencies
├── bookings.db                     # SQLite database (auto-created)
├── templates/
│   ├── index.html                 # Home page
│   ├── booking.html               # Booking form page
│   └── success.html               # Confirmation page
├── static/
│   ├── css/
│   │   └── style.css              # All styling
│   ├── js/
│   │   └── script.js              # Frontend logic
│   └── uploads/                   # Payment proof storage
└── README.md                       # This file
```

## 🚀 Installation & Setup

### Prerequisites
- Python 3.7 or higher
- pip (Python package manager)

### Step 1: Install Dependencies

Navigate to the project directory:
```bash
cd "C:\Users\FATEEMAH\Desktop\GROUP 8\CODE\BY.IMANIII WEBSITE"
```

Install required packages:
```bash
pip install -r requirements.txt
```

### Step 2: Run the Flask Application

```bash
python app.py
```

You should see output similar to:
```
 * Running on http://localhost:5000
 * Debug mode: on
```

### Step 3: Access the Website

Open your browser and navigate to:
```
http://localhost:5000
```
