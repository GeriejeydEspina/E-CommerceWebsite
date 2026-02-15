# Database Connection Guide - WAMPP/phpMyAdmin Integration

## Overview
This guide will help you connect your e-commerce frontend to a WAMPP/phpMyAdmin backend database.

---

## Database Structure

### Required Tables (3 tables with 6 columns each, 10 sample rows)

#### 1. **users** Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('active', 'inactive') DEFAULT 'active'
);

-- Sample Data (10 rows)
INSERT INTO users (name, email, password, status) VALUES
('John Doe', 'john@example.com', '$2y$10$hashedpassword1', 'active'),
('Jane Smith', 'jane@example.com', '$2y$10$hashedpassword2', 'active'),
('Mike Johnson', 'mike@example.com', '$2y$10$hashedpassword3', 'active'),
('Sarah Williams', 'sarah@example.com', '$2y$10$hashedpassword4', 'active'),
('David Brown', 'david@example.com', '$2y$10$hashedpassword5', 'active'),
('Emily Davis', 'emily@example.com', '$2y$10$hashedpassword6', 'active'),
('Chris Wilson', 'chris@example.com', '$2y$10$hashedpassword7', 'inactive'),
('Lisa Anderson', 'lisa@example.com', '$2y$10$hashedpassword8', 'active'),
('Tom Martinez', 'tom@example.com', '$2y$10$hashedpassword9', 'active'),
('Anna Taylor', 'anna@example.com', '$2y$10$hashedpassword10', 'active');
```

#### 2. **products** Table
```sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(50) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  rating DECIMAL(2, 1) DEFAULT 0.0
);

-- Sample Data (10 rows)
INSERT INTO products (name, price, category, stock, rating) VALUES
('Premium Wireless Headphones', 299.99, 'Audio', 15, 4.8),
('Luxury Smart Watch', 599.99, 'Wearables', 3, 4.9),
('Latest Smartphone', 899.99, 'Phones', 20, 4.7),
('Ultra HD Camera', 1299.99, 'Photography', 8, 4.9),
('Professional Laptop', 1499.99, 'Computers', 12, 4.6),
('Gaming Console Pro', 499.99, 'Gaming', 25, 4.8),
('Smart Tablet', 649.99, 'Tablets', 10, 4.5),
('Voice Assistant Speaker', 129.99, 'Smart Home', 30, 4.4),
('Fitness Tracker Band', 89.99, 'Fitness', 18, 4.3),
('Modern Tech Bundle', 399.99, 'Bundles', 7, 4.6);
```

#### 3. **orders** Table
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

-- Sample Data (10 rows)
INSERT INTO orders (user_id, product_id, quantity, total_price) VALUES
(1, 1, 1, 299.99),
(2, 3, 1, 899.99),
(3, 5, 1, 1499.99),
(1, 8, 2, 259.98),
(4, 2, 1, 599.99),
(5, 6, 1, 499.99),
(2, 4, 1, 1299.99),
(6, 7, 1, 649.99),
(7, 9, 2, 179.98),
(3, 10, 1, 399.99);
```

---

## Step 1: Setting Up WAMPP

1. **Download and Install WAMPP**
   - Download from: https://www.wampserver.com/
   - Install to default location (C:\wamp64)
   - Launch WAMPP and ensure all services are running (green icons)

2. **Start Apache and MySQL**
   - Click on WAMPP icon in system tray
   - Start Apache server (port 80)
   - Start MySQL server (port 3306)

---

## Step 2: Create Database in phpMyAdmin

1. **Access phpMyAdmin**
   - Open browser and go to: `http://localhost/phpmyadmin`
   - Login (default: username=root, password=empty)

2. **Create Database**
   ```sql
   CREATE DATABASE ecommerce_db;
   USE ecommerce_db;
   ```

3. **Run the SQL Scripts**
   - Copy and execute the SQL scripts above for all 3 tables
   - Verify tables and data in phpMyAdmin interface

---

## Step 3: Create PHP Backend API

Create a folder in `C:\wamp64\www\ecommerce-api\` and add the following files:

### **config.php** - Database Connection
```php
<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$host = "localhost";
$username = "root";
$password = "";
$database = "ecommerce_db";

$conn = new mysqli($host, $username, $password, $database);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}
?>
```

### **api/products.php** - Get All Products
```php
<?php
include '../config.php';

$sql = "SELECT * FROM products WHERE stock > 0";
$result = $conn->query($sql);

$products = array();
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $products[] = $row;
    }
}

echo json_encode($products);
$conn->close();
?>
```

### **api/register.php** - User Registration
```php
<?php
include '../config.php';

$data = json_decode(file_get_contents("php://input"));

if (isset($data->name) && isset($data->email) && isset($data->password)) {
    $name = $conn->real_escape_string($data->name);
    $email = $conn->real_escape_string($data->email);
    $password = password_hash($data->password, PASSWORD_DEFAULT);
    
    $sql = "INSERT INTO users (name, email, password) VALUES ('$name', '$email', '$password')";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode([
            "success" => true,
            "message" => "Registration successful",
            "user_id" => $conn->insert_id
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "error" => $conn->error
        ]);
    }
} else {
    echo json_encode([
        "success" => false,
        "error" => "Missing required fields"
    ]);
}

$conn->close();
?>
```

### **api/login.php** - User Login
```php
<?php
include '../config.php';

$data = json_decode(file_get_contents("php://input"));

if (isset($data->email) && isset($data->password)) {
    $email = $conn->real_escape_string($data->email);
    
    $sql = "SELECT * FROM users WHERE email = '$email' AND status = 'active'";
    $result = $conn->query($sql);
    
    if ($result->num_rows > 0) {
        $user = $result->fetch_assoc();
        
        if (password_verify($data->password, $user['password'])) {
            unset($user['password']); // Don't send password back
            echo json_encode([
                "success" => true,
                "user" => $user
            ]);
        } else {
            echo json_encode([
                "success" => false,
                "error" => "Invalid password"
            ]);
        }
    } else {
        echo json_encode([
            "success" => false,
            "error" => "User not found"
        ]);
    }
} else {
    echo json_encode([
        "success" => false,
        "error" => "Missing credentials"
    ]);
}

$conn->close();
?>
```

### **api/orders.php** - Create Order
```php
<?php
include '../config.php';

$data = json_decode(file_get_contents("php://input"));

if (isset($data->user_id) && isset($data->product_id) && isset($data->quantity)) {
    $user_id = intval($data->user_id);
    $product_id = intval($data->product_id);
    $quantity = intval($data->quantity);
    
    // Get product price
    $sql = "SELECT price FROM products WHERE id = $product_id";
    $result = $conn->query($sql);
    
    if ($result->num_rows > 0) {
        $product = $result->fetch_assoc();
        $total_price = $product['price'] * $quantity;
        
        // Create order
        $sql = "INSERT INTO orders (user_id, product_id, quantity, total_price) 
                VALUES ($user_id, $product_id, $quantity, $total_price)";
        
        if ($conn->query($sql) === TRUE) {
            // Update stock
            $conn->query("UPDATE products SET stock = stock - $quantity WHERE id = $product_id");
            
            echo json_encode([
                "success" => true,
                "order_id" => $conn->insert_id,
                "total_price" => $total_price
            ]);
        } else {
            echo json_encode([
                "success" => false,
                "error" => $conn->error
            ]);
        }
    } else {
        echo json_encode([
            "success" => false,
            "error" => "Product not found"
        ]);
    }
} else {
    echo json_encode([
        "success" => false,
        "error" => "Missing required fields"
    ]);
}

$conn->close();
?>
```

---

## Step 4: Update React Frontend

Create an API service file in your React project:

### **src/services/api.ts**
```typescript
const API_BASE_URL = 'http://localhost/ecommerce-api/api';

export const api = {
  // Get all products
  getProducts: async () => {
    const response = await fetch(`${API_BASE_URL}/products.php`);
    return response.json();
  },

  // Register new user
  register: async (name: string, email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/register.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    return response.json();
  },

  // Login user
  login: async (email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/login.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return response.json();
  },

  // Create order
  createOrder: async (userId: number, productId: number, quantity: number) => {
    const response = await fetch(`${API_BASE_URL}/orders.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, product_id: productId, quantity })
    });
    return response.json();
  }
};
```

### Update **App.tsx** to use the API:
```typescript
// Replace mock data import with:
import { api } from '@/services/api';

// In your component, replace useState with:
const [products, setProducts] = useState([]);

// Add useEffect to fetch products:
useEffect(() => {
  const fetchProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };
  fetchProducts();
}, []);

// Update login handler to use API:
const handleLogin = async (email: string, password: string, name?: string) => {
  try {
    const result = name 
      ? await api.register(name, email, password)
      : await api.login(email, password);
    
    if (result.success) {
      setIsLoggedIn(true);
      setUserName(result.user.name);
      setUserId(result.user.id); // Store user ID for orders
      setIsAuthOpen(false);
      toast.success('Login successful!');
    } else {
      toast.error(result.error);
    }
  } catch (error) {
    toast.error('Connection error. Check if WAMPP is running.');
  }
};
```

---

## Step 5: Testing the Connection

1. **Verify WAMPP is Running**
   ```
   - Apache: Green icon ✓
   - MySQL: Green icon ✓
   ```

2. **Test API Endpoints**
   - Products: `http://localhost/ecommerce-api/api/products.php`
   - Should return JSON array of products

3. **Test Frontend Connection**
   - Run your React app
   - Try to sign up/login
   - Try adding products to cart
   - Check phpMyAdmin for new entries

---

## Troubleshooting

### Common Issues:

**1. CORS Error**
   - Ensure `header("Access-Control-Allow-Origin: *");` is in config.php

**2. Connection Refused**
   - Check if Apache and MySQL are running in WAMPP
   - Verify port 80 (Apache) and 3306 (MySQL) are not blocked

**3. 404 Not Found**
   - Verify folder structure: `C:\wamp64\www\ecommerce-api\`
   - Check file paths in fetch URLs

**4. Database Connection Failed**
   - Verify credentials in config.php
   - Ensure database 'ecommerce_db' exists

---

## Security Recommendations (Production)

⚠️ **Important**: This setup is for development only!

For production:
1. Use environment variables for database credentials
2. Implement JWT authentication
3. Add input validation and sanitization
4. Use prepared statements for SQL queries
5. Enable HTTPS
6. Implement rate limiting
7. Add proper error handling
8. Use secure password hashing (bcrypt with high cost)

---

## Additional Resources

- WAMPP Documentation: https://www.wampserver.com/
- PHP MySQL Tutorial: https://www.php.net/manual/en/book.mysqli.php
- React Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

---

**Need Help?**
If you encounter issues, check:
1. WAMPP error logs: `C:\wamp64\logs\`
2. Browser console for frontend errors
3. Network tab to inspect API calls
