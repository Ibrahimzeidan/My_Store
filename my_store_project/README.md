# My Store Project

A beginner-friendly full-stack e-commerce project built with Django, Django REST Framework, Next.js, and SQLite or Supabase Postgres.

## Project Structure

```text
my_store_project/
|-- backend/
`-- frontend/
```

## Backend Setup

Open a terminal in `backend/`:

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_users
python manage.py seed_products
python manage.py runserver
```

Backend URL: `http://127.0.0.1:8000/`

## Sample Data Seeder

The project includes reusable database seeders:

```bash
python manage.py seed_users
python manage.py seed_products
```

They create demo users and sample store content so a fresh clone does not look empty:

- 1 demo admin user
- 2 demo customer users
- 4 saved demo addresses
- 6 categories
- 18 products
- Featured products
- Product prices, descriptions, stock values, and image URLs

The seeders are safe to run more than once. They update demo users and sample products instead of creating duplicates.

## Demo Users

Use these development accounts after running `python manage.py seed_users`:

| Role | Username | Email | Password |
| --- | --- | --- | --- |
| Admin | `demo_admin` | `demo_admin@example.com` | `DemoPass123!` |
| Customer | `demo_customer` | `customer@example.com` | `DemoPass123!` |
| Customer | `sarah_buyer` | `sarah@example.com` | `DemoPass123!` |

The admin user can access the Django admin dashboard at `http://127.0.0.1:8000/admin/`.

These accounts are for development and demo use only. Change or remove them before deploying a real store.

Seeder files:

```text
backend/users/management/commands/seed_users.py
backend/products/management/commands/seed_products.py
```

## Inventory Management

Stock is tracked on each product. The Django admin product dashboard shows low-stock and out-of-stock alerts:

```text
backend/products/models.py
backend/products/admin.py
```

Low stock means the product has 1-5 units left. Out of stock means the product has 0 units left.

## Database Setup

By default, the backend uses local SQLite:

```text
backend/db.sqlite3
```

To use Supabase instead, copy the example environment file:

```bash
cp backend/.env.example backend/.env
```

On Windows PowerShell:

```powershell
Copy-Item backend\.env.example backend\.env
```

Then add your Supabase Postgres connection string to `backend/.env`:

```env
DATABASE_URL=postgresql://postgres.PROJECT_REF:YOUR_PASSWORD@aws-0-REGION.pooler.supabase.com:5432/postgres
DB_CONN_MAX_AGE=600
```

After setting `DATABASE_URL`, run:

```bash
cd backend
python manage.py migrate
python manage.py seed_users
python manage.py seed_products
```

If your Supabase password contains special characters, URL-encode the password before putting it in `DATABASE_URL`.

## Frontend Setup

Open a terminal in `frontend/`:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:3000/`

## Main API Endpoints

- `GET /api/products/`
- `GET /api/products/categories/`
- `GET /api/products/<id>/`
- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `POST /api/auth/password-reset/`
- `POST /api/auth/password-reset/confirm/`
- `GET /api/cart/`
- `GET /api/orders/`

## Included Features

- JWT authentication with register and login
- Password reset (optional but recommended), with forgot-password and reset-password pages
- Demo user seeder with admin and customer accounts
- Product listing, search, filtering, sorting, and pagination
- Inventory stock tracking with Django Admin low-stock alerts
- Sample product and category seeder
- Cart management with stock validation
- Checkout, order history, and order details
- Profile management and saved addresses
- Contact form with Django Admin storage
- Django Admin for users, products, categories, addresses, contact messages, and orders
