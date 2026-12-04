# Carpenter Stock Management System

A modular web application built with **Python Django** and **SQLite**, featuring a responsive **Bootstrap 5** shopkeeper-friendly interface, role-based **Owner & Customer authentication**, and **PWA** support (Web App Manifest & Service Worker).

---

## Tech Stack

- **Backend:** Python 3.13, Django 6.1.4
- **Frontend:** Django Templates, HTML5, CSS3, Bootstrap 5.3.3, Bootstrap Icons, Vanilla JavaScript
- **Database:** SQLite (`carpenter_management/db.sqlite3`, local-only and excluded from Git)
- **PWA:** Web App Manifest (`static/pwa/manifest.json`) and Service Worker (`static/pwa/sw.js`, served at `/sw.js`)

---

## Repository Structure

```text
Carpenter Stock Management System/
├── .gitignore
├── requirements.txt
├── README.md
└── carpenter_management/
    ├── manage.py
    ├── config/                 # Project settings, root URLs, dashboard router & /sw.js view
    ├── accounts/               # Owner & Customer registration, login, role guards & dashboards
    ├── shop/                   # Shop profile module (starter scaffold)
    ├── employees/              # Employees module (starter scaffold)
    ├── customers/              # Customers module (starter scaffold)
    ├── products/               # Products & stock module (starter scaffold)
    ├── sales/                  # Sales orders module (starter scaffold)
    ├── invoices/               # Invoices & billing module (starter scaffold)
    ├── templates/
    │   ├── base.html
    │   ├── dashboard.html
    │   ├── components/         # Reusable Bootstrap 5 navbar, sidebar, cards, tables, forms & buttons
    │   ├── shop/
    │   ├── employees/
    │   ├── customers/
    │   ├── products/
    │   ├── sales/
    │   └── invoices/
    └── static/
        ├── css/style.css
        ├── js/main.js
        ├── images/
        └── pwa/
```

---

## Installation & Running Locally

### 1. Clone the repository
```bash
git clone <your-github-repo-url>
cd "Carpenter Stock Management System"
```

### 2. Create and activate a virtual environment

**Windows (PowerShell):**
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux:**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Apply database migrations
```bash
cd carpenter_management
python manage.py migrate
```

### 5. Verify system checks & tests
```bash
python manage.py check
python manage.py test
```

### 6. Start the development server
```bash
python manage.py runserver
```
Open `http://127.0.0.1:8000/` in your browser. Unauthenticated users are redirected to the account portal (`/accounts/`).

---

## Django Apps & Responsibilities

| App / Module | Status | Responsibilities |
| :--- | :--- | :--- |
| **`config`** | Active | Core project configuration (`settings.py`), root URL routing (`urls.py`), root `/` role-based dashboard redirect (`views.py`), and root-scoped `/sw.js` service worker view. |
| **`accounts`** | Implemented | Separate **Shop Owner** (`UserProfile` + `OwnerProfile` with shop name, GST number, and shop address) and **Customer** (`UserProfile` + `CustomerProfile`) registration/login flows, `EmailOrUsernameBackend`, `@owner_required` / `@customer_required` decorators, `RoleAccessMiddleware`, Owner & Customer dashboards, profile view, POST logout, and unit tests. |
| **`shop`** | Starter Scaffold | Dedicated module for shop profile and business configuration (`/shop/`). Currently restricted to authenticated Shop Owners via `RoleAccessMiddleware`. |
| **`employees`** | Starter Scaffold | Dedicated module for managing workshop staff/carpenters (`/employees/`). Owner-only route with starter list view & template. |
| **`customers`** | Starter Scaffold | Dedicated module for managing customer records (`/customers/`). Owner-only route with starter list view & template. |
| **`products`** | Starter Scaffold | Dedicated module for timber, hardware, and product records (`/products/`). Owner-only route with starter list view & template. |
| **`sales`** | Starter Scaffold | Dedicated module for recording and tracking sales orders (`/sales/`). Owner-only route with starter list view & template. |
| **`invoices`** | Starter Scaffold | Dedicated module for generating and managing customer bills (`/invoices/`). Owner-only route with starter list view & template. |

---

## Reusable Frontend & PWA Architecture

- **Base Layout (`templates/base.html`):** Bootstrap 5.3.3 shell with sticky desktop dark-brown sidebar, mobile/tablet Bootstrap Offcanvas drawer, top navbar, Django flash messages, and `"Powered by SQLite"` footer.
- **Reusable Components (`templates/components/`):**
  - Navigation: `navbar.html`, `sidebar.html`, `sidebar_links.html`
  - Layout & Feedback: `page_header.html`, `messages.html`, `button.html`
  - Cards & Data Display: `stat_card.html`, `table_card.html` (with built-in client-side `[data-table-search]` filtering)
  - Forms: `form_card.html`, `form_field.html`
- **Static & PWA (`static/`):** Custom theme variables and responsive rules in `static/css/style.css`, PWA service worker registration & install prompt handling in `static/js/main.js`, Web App Manifest in `static/pwa/manifest.json`, and Service Worker in `static/pwa/sw.js`.

---

## Files Both Developers Must Coordinate Before Modifying

To avoid merge conflicts and broken UI/backend contracts, **coordinate with your teammate before editing any of the following files**:

1. **`carpenter_management/config/settings.py`**
   - Shared `INSTALLED_APPS`, `MIDDLEWARE` order (`RoleAccessMiddleware` must remain after `MessageMiddleware`), `AUTHENTICATION_BACKENDS`, `TEMPLATES`, and `STATICFILES_DIRS`.
2. **`carpenter_management/config/urls.py` & `carpenter_management/config/views.py`**
   - Top-level URL namespaces, root `/` dashboard routing, and `/sw.js`.
3. **`carpenter_management/accounts/middleware.py` & `carpenter_management/accounts/decorators.py`**
   - Defines which URL prefixes are Owner-only (`/shop/`, `/employees/`, `/customers/`, `/products/`, `/sales/`, `/invoices/`). Backend developers opening customer-facing views (e.g., customer order/invoice pages) must coordinate prefix rules here.
4. **`carpenter_management/templates/base.html` & `templates/components/*.html`**
   - Shared template blocks (`title`, `navbar_title`, `content`, `extra_css`, `extra_js`), URL names used in `sidebar_links.html` / `navbar.html`, and context variable contracts (`form`, `headers`, `rows`, `stats`).
5. **`carpenter_management/static/css/style.css`, `static/js/main.js`, and `static/pwa/sw.js`**
   - Shared CSS class names (`.cms-card`, `.portal-card`, `.btn-touch`, `.cms-table`), JS hooks (`[data-table-search]`, `#pwaInstallBtn`), and cached asset paths.
6. **App `urls.py`, `views.py`, `models.py`, and `migrations/`**
   - Coordinate named URL patterns (`app_name` and `name='...'`) and template context dictionaries before changing views or models, and never commit conflicting migration numbers without pulling `main` first.
7. **`requirements.txt` & `.gitignore`**
   - Coordinate whenever adding new Python packages (e.g., Pillow or WeasyPrint) so both developers stay on matching dependencies.

---

## Collaboration Guidelines

- Never commit `.venv/`, `__pycache__/`, `*.pyc`, `db.sqlite3`, or `.env` files.
- Always run `python manage.py check` and `python manage.py test` before opening a Pull Request.
- Create feature branches per module (e.g., `feature/products-crud`, `feature/sales-ui`) instead of committing directly to `main`.



