# 🌾 KisanMitra – Agricultural Advisory Website

> **BCA Final Year Major Project**  
> A complete agricultural advisory web application for Indian farmers.

---

## 📌 Project Overview

KisanMitra (Farmer's Friend) is a bilingual (Hindi + English) agricultural advisory website that helps Indian farmers with:

- 🌱 **Crop Recommendations** based on soil, season, rainfall & temperature
- 🐛 **Pest & Disease Guide** with treatment information
- 🏛️ **Government Schemes** (PM-KISAN, PMFBY, KCC, PMKSY, eNAM, etc.)
- 📞 **Contact & Expert Query** form with database storage
- 💧 **Weather Display** widget
- 📈 **Market Price** database (mandi rates)

---

## 🗂️ Project Structure

```
agri-advisory/
│
├── index.html                  ← Home Page
│
├── pages/
│   ├── crop.html               ← Crop Recommendation Page
│   ├── pest.html               ← Pest & Disease Guide
│   ├── schemes.html            ← Government Schemes
│   └── contact.html            ← Contact / Ask an Expert
│
├── css/
│   └── style.css               ← All styling (mobile-first)
│
├── js/
│   └── main.js                 ← Language toggle, crop logic, filters
│
├── php/
│   ├── db_connect.php          ← Database connection (configure this)
│   ├── get_crops.php           ← Crop recommendation API endpoint
│   ├── submit_contact.php      ← Contact form submission handler
│   └── get_prices.php          ← Market prices API endpoint
│
├── database.sql                ← Full MySQL database schema + sample data
│
└── README.md                   ← This file
```

---

## ⚙️ Tech Stack

| Layer     | Technology              |
|-----------|------------------------|
| Frontend  | HTML5, CSS3, JavaScript (Vanilla) |
| Backend   | PHP 7.4+               |
| Database  | MySQL 5.7+             |
| Server    | Apache (XAMPP/WAMP)    |

---

## 🚀 Setup Instructions (Local – XAMPP)

### Step 1: Install XAMPP
Download from [apachefriends.org](https://www.apachefriends.org/) and install.

### Step 2: Clone / Download the Project
```bash
# Option A: Clone from GitHub
git clone https://github.com/YOUR_USERNAME/agri-advisory.git

# Option B: Download ZIP and extract
```
Place the project folder inside:
```
C:\xampp\htdocs\agri-advisory\    (Windows)
/opt/lampp/htdocs/agri-advisory/  (Linux)
```

### Step 3: Set Up the Database
1. Start XAMPP → Start **Apache** and **MySQL**
2. Open browser → go to `http://localhost/phpmyadmin`
3. Click **New** → create database named `kisanmitra_db`
4. Select `kisanmitra_db` → click **Import**
5. Choose `database.sql` from your project → click **Go**
6. ✅ All tables and sample data will be imported

### Step 4: Configure Database Connection
Open `php/db_connect.php` and update:
```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');       // your MySQL username
define('DB_PASS', '');           // your MySQL password (blank in XAMPP)
define('DB_NAME', 'kisanmitra_db');
```

### Step 5: Open the Website
Visit: `http://localhost/agri-advisory/`

---

## 🌐 GitHub Upload Guide

### First-Time Setup

```bash
# 1. Go into the project folder
cd agri-advisory

# 2. Initialise a Git repository
git init

# 3. Add all files to staging
git add .

# 4. Make your first commit
git commit -m "Initial commit: KisanMitra Agricultural Advisory Website"

# 5. Connect to your GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/agri-advisory.git

# 6. Push to GitHub
git push -u origin main
```

### Updating GitHub After Changes

```bash
git add .
git commit -m "Describe what you changed"
git push
```

### Create a `.gitignore` File
Prevents sensitive files from being uploaded:
```
# Create a file named .gitignore with these contents:
php/db_connect.php
*.log
.DS_Store
Thumbs.db
```

> ⚠️ **Never upload your db_connect.php with real passwords to GitHub!**

---

## 📋 Database Tables

| Table               | Purpose                                    |
|---------------------|--------------------------------------------|
| `users`             | Registered farmers                         |
| `crop_data`         | Crop suitability rules (soil/season/etc.)  |
| `pest_diseases`     | Pest and disease info + remedies           |
| `government_schemes`| All scheme details                         |
| `contact_queries`   | Messages from the contact form             |
| `market_prices`     | Daily mandi (market) crop prices           |

---

## ✨ Features

- ✅ Bilingual (Hindi / English) with one-click toggle
- ✅ Mobile-responsive (works on phones)
- ✅ Crop recommendation based on 4 parameters
- ✅ Pest filter by crop type + search
- ✅ Government scheme eligibility checker
- ✅ Contact form with database storage
- ✅ SQL Injection protected (prepared statements)
- ✅ Clean, well-commented code

---

## 🔒 Security Notes

- All PHP inputs use `filter_input()` for sanitisation
- All database queries use **prepared statements** (no SQL injection possible)
- Never commit real credentials to GitHub
- In production: use environment variables for DB credentials

---

## 📚 Common Mistakes to Avoid

| Mistake | Fix |
|---------|-----|
| Blank page in PHP | Check XAMPP is running; PHP errors in `logs/` |
| Hindi not showing | Ensure `charset=utf8mb4` in DB and HTML |
| Form not submitting | Confirm PHP file path is correct in `fetch()` |
| GitHub push rejected | Run `git pull` first to sync |
| Images broken | Use relative paths (`../images/` not `/images/`) |

---

## 👨‍💻 Author

**Your Name Here**  
BCA Final Year | [Your College Name]  
GitHub: [@your_username](https://github.com/your_username)

---

## 📄 License

This project is open-source. Feel free to use and modify for educational purposes.

---

*Made with ❤️ for Indian Farmers 🇮🇳*
