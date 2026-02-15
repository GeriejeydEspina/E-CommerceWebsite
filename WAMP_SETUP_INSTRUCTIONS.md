# 🚀 Complete WAMP Setup Instructions

## ✅ What's Already Working

Your PHP API is **working correctly**! The files are executing properly:
- ✅ `products.php` returns JSON (currently empty `[]` because database is empty)
- ✅ `login.php` returns proper error messages (expects POST data)
- ✅ `register.php` and `orders.php` are working

The "Text Document" label in File Explorer is just Windows display - **your files are actually `.php` and working!**

---

## 📋 Step-by-Step Setup

### Step 1: Populate the Database

1. **Open phpMyAdmin**: `http://localhost/phpmyadmin`
2. **Select database**: Click on `ecommerce_db` in the left sidebar
3. **Open SQL tab**: Click the "SQL" tab at the top
4. **Run the setup script**:
   - Open the file `database_setup.sql` from your project folder
   - Copy ALL the SQL code
   - Paste it into the SQL tab in phpMyAdmin
   - Click "Go" button

   This will:
   - Create all 3 tables (if they don't exist)
   - Insert 10 products
   - Insert 10 sample users (password: `password123`)

5. **Verify**: 
   - Go to `http://localhost/ecommerce-api/api/products.php`
   - You should now see a JSON array with 10 products!

---

### Step 2: Test the API Endpoints

Open these URLs in your browser to test:

1. **Products** (should show 10 products):
   ```
   http://localhost/ecommerce-api/api/products.php
   ```

2. **Login** (will show error - this is normal, needs POST data):
   ```
   http://localhost/ecommerce-api/api/login.php
   ```

3. **Register** (will show error - this is normal, needs POST data):
   ```
   http://localhost/ecommerce-api/api/register.php
   ```

---

### Step 3: Run Your React Frontend

1. **Open terminal** in your project folder:
   ```bash
   cd "C:\Users\USER\Downloads\E-commerce Website"
   ```

2. **Install dependencies** (if not done):
   ```bash
   npm install
   ```

3. **Start dev server**:
   ```bash
   npm run dev
   ```

4. **Open browser**: `http://localhost:5173`

---

### Step 4: Test the Full Connection

1. **View Products**: 
   - Products should load from your MariaDB database
   - If you see "Loading products..." forever, check:
     - WAMP is running (green icon)
     - Database has products (run `database_setup.sql`)
     - Check browser console for errors

2. **Test Registration**:
   - Click "Sign In" → Switch to "Sign Up"
   - Enter: Name, Email, Password
   - Click "Sign Up"
   - Should show success message

3. **Test Login**:
   - Use test account: `john@example.com` / `password123`
   - Or use the account you just created
   - Should log in successfully

4. **Test Add to Cart**:
   - After logging in, click "Add to Cart" on any product
   - Should create an order in the database
   - Cart counter should increase

---

## 🔗 Important URLs

| Service | URL |
|---------|-----|
| **phpMyAdmin** | `http://localhost/phpmyadmin` |
| **Products API** | `http://localhost/ecommerce-api/api/products.php` |
| **Login API** | `http://localhost/ecommerce-api/api/login.php` |
| **Register API** | `http://localhost/ecommerce-api/api/register.php` |
| **Orders API** | `http://localhost/ecommerce-api/api/orders.php` |
| **React Frontend** | `http://localhost:5173` |

---

## 🐛 Troubleshooting

### Issue: Products API returns `[]` (empty array)

**Solution**: Run the `database_setup.sql` script in phpMyAdmin to populate products.

### Issue: "Connection error" in React app

**Check**:
1. WAMP is running (Apache + MySQL both green)
2. Test API directly: `http://localhost/ecommerce-api/api/products.php`
3. Check browser console (F12) for CORS errors
4. Verify `config.php` has correct database name: `ecommerce_db`

### Issue: Login/Register shows error

**Normal behavior**: These endpoints need POST data. They'll show errors when accessed via browser GET request. They work correctly when called from your React app.

### Issue: Files showing as ".txt" in File Explorer

**This is normal!** Windows File Explorer shows PHP files as "Text Document" type, but they're still `.php` files. The fact that `localhost/ecommerce-api/api/products.php` returns JSON proves they're working as PHP files.

---

## 📁 Folder Structure (Don't Move Anything!)

```
C:\wamp64\www\ecommerce-api\          ← PHP API (stays here)
  ├── config.php
  └── api\
      ├── products.php
      ├── login.php
      ├── register.php
      └── orders.php

C:\Users\USER\Downloads\E-commerce Website\  ← React app (stays here)
  ├── src\
  ├── package.json
  └── ...
```

**You do NOT need to move your React project into `www` folder!**

---

## ✅ Success Checklist

- [ ] WAMP is running (green icon)
- [ ] Database `ecommerce_db` exists in phpMyAdmin
- [ ] Ran `database_setup.sql` successfully
- [ ] `http://localhost/ecommerce-api/api/products.php` shows 10 products
- [ ] React app running on `http://localhost:5173`
- [ ] Products load in React app from database
- [ ] Can register new user
- [ ] Can login with test account (`john@example.com` / `password123`)
- [ ] Can add products to cart (creates orders in database)

---

## 🎉 You're Done!

Your e-commerce website is now fully connected to WAMP/MariaDB!

- **Frontend**: React app at `http://localhost:5173`
- **Backend**: PHP API at `http://localhost/ecommerce-api/api/`
- **Database**: MariaDB via phpMyAdmin at `http://localhost/phpmyadmin`

All three are working together! 🚀
