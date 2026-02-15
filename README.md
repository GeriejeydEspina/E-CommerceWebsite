# 🛍️ ShopHub - Modern E-Commerce Website

A stunning, fully responsive e-commerce website built with React, TypeScript, and Tailwind CSS. Features smooth scrolling, authentication system, shopping cart, and ready for WAMPP/phpMyAdmin backend integration.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwind-css)

---

## ✨ Features

### 🎨 Frontend Features
- **Sticky Navigation Bar** - Fixed header with smooth scroll navigation
- **Smooth Scrolling** - Beautiful CSS smooth-scroll between sections
- **Authentication System** - Sign-in/Sign-up modal with form validation
- **Product Catalog** - 10 sample products with images, ratings, and pricing
- **Shopping Cart** - Add to cart functionality (requires login)
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Toast Notifications** - Real-time feedback for user actions
- **Custom Scrollbar** - Gradient-styled scrollbar for modern look
- **Loading States** - Professional loading indicators

### 🔐 Authentication
- Sign-up for new users
- Sign-in for existing users
- Protected shopping features
- User session management
- Logout functionality

### 🛒 Shopping Experience
- Browse products by category
- View product details (price, rating, stock)
- Add products to cart (login required)
- Cart counter in navigation
- Low stock indicators

### 📱 Responsive & Accessible
- Mobile-first design
- Hamburger menu for mobile
- Touch-friendly buttons
- Accessible forms and navigation

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or pnpm package manager

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

3. **Open in Browser**
   ```
   http://localhost:5173
   ```

---

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── Header.tsx              # Sticky navigation
│   │   │   ├── AuthModal.tsx           # Sign-in/Sign-up modal
│   │   │   ├── ProductCard.tsx         # Product display card
│   │   │   ├── LoadingSpinner.tsx      # Loading component
│   │   │   └── ui/                     # UI components library
│   │   ├── data/
│   │   │   └── mockData.ts             # Sample product data
│   │   └── App.tsx                     # Main application
│   ├── services/
│   │   └── api.ts                      # API service (WAMPP integration)
│   └── styles/
│       ├── index.css                   # Global styles + smooth scroll
│       ├── tailwind.css                # Tailwind imports
│       └── theme.css                   # Design tokens
│
├── DATABASE_SETUP_GUIDE.md             # Complete database setup
├── PHP_API_ENDPOINTS.md                # PHP backend endpoints
├── QUICK_START.md                      # Quick reference guide
└── README.md                           # This file
```

---

## 🎯 How It Works

### Current State (Frontend Only)
The app currently runs with **mock data** and simulated authentication:
- Products are loaded from `mockData.ts`
- Sign-in/Sign-up saves to browser state
- Cart is stored in component state
- Perfect for demos and prototyping

### With Backend (WAMPP Integration)
When connected to WAMPP/phpMyAdmin:
- Products load from MySQL database
- Real user authentication
- Orders saved to database
- Persistent shopping cart

---

## 🔌 Backend Integration

### Database Structure (3 Tables)

#### 1️⃣ Users Table (6 columns, 10 rows)
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('active', 'inactive') DEFAULT 'active'
);
```

#### 2️⃣ Products Table (6 columns, 10 rows)
```sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(50) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  rating DECIMAL(2, 1) DEFAULT 0.0
);
```

#### 3️⃣ Orders Table (6 columns, 10 rows)
```sql
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  total_price DECIMAL(10, 2) NOT NULL,
  order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

### Setup Instructions
📖 **See `DATABASE_SETUP_GUIDE.md` for complete step-by-step instructions**

Quick Overview:
1. Install WAMPP
2. Create database `ecommerce_db`
3. Run SQL scripts to create tables
4. Add PHP API files to `C:\wamp64\www\ecommerce-api\`
5. Update frontend to use API endpoints

---

## 🎨 Design Features

### Color Scheme
- Primary: Blue (#3B82F6) → Purple (#9333EA) gradient
- Background: Gray-50 (#F9FAFB)
- Text: Gray-800 (#1F2937)
- Accent: Various semantic colors

### Typography
- Modern sans-serif font stack
- Clear hierarchy with headings
- Readable body text

### Components
- Shadcn UI components (Radix UI)
- Lucide React icons
- Custom styled buttons and forms
- Smooth animations and transitions

---

## 🛠️ Technology Stack

### Frontend
- **React 18.3.1** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4.0** - Styling
- **Vite** - Build tool
- **Radix UI** - Accessible components
- **Lucide React** - Icons
- **Sonner** - Toast notifications

### Backend (Optional)
- **PHP 8+** - Server-side language
- **MySQL** - Database
- **WAMPP** - Local server stack
- **phpMyAdmin** - Database management

---

## 📋 Features Checklist

- ✅ Sticky/Fixed navigation bar
- ✅ Smooth scrolling between sections
- ✅ Sign-in/Sign-up authentication
- ✅ Product display with images
- ✅ Shopping cart functionality
- ✅ Add to cart (requires login)
- ✅ Cart counter badge
- ✅ Mobile responsive design
- ✅ Toast notifications
- ✅ Loading states
- ✅ 3 database tables ready
- ✅ 6 columns per table
- ✅ 10 sample rows per table
- ✅ PHP API endpoints
- ✅ Complete setup documentation

---

## 🎥 Demo Workflow

1. **Landing Page**
   - Hero section with call-to-action
   - Features showcase
   - Smooth scroll navigation

2. **Browse Products**
   - Click "Products" in menu
   - Smoothly scrolls to product section
   - View 10 featured products

3. **Try Shopping**
   - Click "Add to Cart" on any product
   - Prompted to sign in

4. **Authentication**
   - Click "Sign In" button
   - Switch to "Sign Up"
   - Create account with name, email, password

5. **Shop Authenticated**
   - After login, add products to cart
   - Cart counter updates
   - Success notifications appear

6. **Navigation**
   - Click menu items (Home, Products, Featured, Contact)
   - Page smoothly scrolls to each section
   - Menu stays fixed at top

---

## 🔧 Customization

### Update Products
Edit `/src/app/data/mockData.ts` to change products, prices, or add more items.

### Change Colors
Modify `/src/styles/theme.css` to update the color scheme and design tokens.

### Add Sections
Add new sections in `/src/app/App.tsx` and update navigation in `/src/app/components/Header.tsx`.

### Backend URL
Update API base URL in `/src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://your-server/ecommerce-api/api';
```

---

## 📚 Documentation Files

| File | Description |
|------|-------------|
| `README.md` | Main project documentation (this file) |
| `QUICK_START.md` | Quick reference guide |
| `DATABASE_SETUP_GUIDE.md` | Complete WAMPP/phpMyAdmin setup |
| `PHP_API_ENDPOINTS.md` | All PHP API endpoints with examples |

---

## 🐛 Troubleshooting

### Issue: Smooth scrolling not working
**Solution**: Ensure browser supports CSS `scroll-behavior`. Most modern browsers do.

### Issue: Images not loading
**Solution**: Check internet connection. Images are loaded from Unsplash CDN.

### Issue: WAMPP connection fails
**Solution**: 
1. Verify WAMPP services are running (green icons)
2. Check Apache is on port 80
3. Check MySQL is on port 3306
4. Verify CORS headers in `config.php`

### Issue: Database connection error
**Solution**:
1. Verify database name is `ecommerce_db`
2. Check credentials in `config.php`
3. Ensure MySQL service is running

---

## 🚀 Deployment

### Frontend Deployment
Deploy to any static hosting:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop `dist` folder
- **GitHub Pages**: Configure gh-pages

### Backend Deployment
For production backend:
1. Use a hosting service with PHP & MySQL
2. Update security configurations
3. Implement JWT authentication
4. Add input validation
5. Enable HTTPS

---

## 📝 To-Do / Enhancements

- [ ] Implement full shopping cart page
- [ ] Add product search functionality
- [ ] Add product filtering by category
- [ ] Implement wishlist feature
- [ ] Add user profile page
- [ ] Order history page
- [ ] Product reviews and ratings
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Admin dashboard

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Credits

- **Images**: [Unsplash](https://unsplash.com)
- **Icons**: [Lucide](https://lucide.dev)
- **UI Components**: [Radix UI](https://www.radix-ui.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)

---

## 💬 Support

Need help? Check the documentation:
- `QUICK_START.md` - Quick reference
- `DATABASE_SETUP_GUIDE.md` - Backend setup
- `PHP_API_ENDPOINTS.md` - API reference

---

## 🎉 Acknowledgments

Built with modern web technologies and best practices. Perfect for learning, prototyping, or building your own e-commerce platform!

---

**Made with ❤️ using React and Tailwind CSS**

Happy Shopping! 🛍️
