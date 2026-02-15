# Additional PHP API Endpoint

## Get User Orders (user-orders.php)

Add this file to your API folder for fetching a user's order history.

### Location
```
C:\wamp64\www\ecommerce-api\api\user-orders.php
```

### Code
```php
<?php
include '../config.php';

// Get user_id from query parameter
$user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : 0;

if ($user_id > 0) {
    // Join orders with products to get complete order details
    $sql = "SELECT 
                o.id as order_id,
                o.user_id,
                o.product_id,
                o.quantity,
                o.total_price,
                o.order_date,
                p.name as product_name,
                p.category,
                p.price as unit_price
            FROM orders o
            INNER JOIN products p ON o.product_id = p.id
            WHERE o.user_id = $user_id
            ORDER BY o.order_date DESC";
    
    $result = $conn->query($sql);
    
    $orders = array();
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            $orders[] = $row;
        }
    }
    
    echo json_encode([
        "success" => true,
        "orders" => $orders
    ]);
} else {
    echo json_encode([
        "success" => false,
        "error" => "Invalid user_id"
    ]);
}

$conn->close();
?>
```

---

## Update Product Stock Endpoint

### Location
```
C:\wamp64\www\ecommerce-api\api\update-stock.php
```

### Code
```php
<?php
include '../config.php';

$data = json_decode(file_get_contents("php://input"));

if (isset($data->product_id) && isset($data->quantity)) {
    $product_id = intval($data->product_id);
    $quantity = intval($data->quantity);
    
    // Check current stock
    $sql = "SELECT stock FROM products WHERE id = $product_id";
    $result = $conn->query($sql);
    
    if ($result->num_rows > 0) {
        $product = $result->fetch_assoc();
        
        if ($product['stock'] >= $quantity) {
            // Update stock
            $sql = "UPDATE products SET stock = stock - $quantity WHERE id = $product_id";
            
            if ($conn->query($sql) === TRUE) {
                echo json_encode([
                    "success" => true,
                    "new_stock" => $product['stock'] - $quantity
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
                "error" => "Insufficient stock"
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

## Get Product by ID Endpoint

### Location
```
C:\wamp64\www\ecommerce-api\api\product.php
```

### Code
```php
<?php
include '../config.php';

$product_id = isset($_GET['id']) ? intval($_GET['id']) : 0;

if ($product_id > 0) {
    $sql = "SELECT * FROM products WHERE id = $product_id";
    $result = $conn->query($sql);
    
    if ($result->num_rows > 0) {
        $product = $result->fetch_assoc();
        echo json_encode([
            "success" => true,
            "product" => $product
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "error" => "Product not found"
        ]);
    }
} else {
    echo json_encode([
        "success" => false,
        "error" => "Invalid product_id"
    ]);
}

$conn->close();
?>
```

---

## Get Products by Category

### Location
```
C:\wamp64\www\ecommerce-api\api\products-by-category.php
```

### Code
```php
<?php
include '../config.php';

$category = isset($_GET['category']) ? $conn->real_escape_string($_GET['category']) : '';

if (!empty($category)) {
    $sql = "SELECT * FROM products WHERE category = '$category' AND stock > 0 ORDER BY rating DESC";
} else {
    $sql = "SELECT * FROM products WHERE stock > 0 ORDER BY rating DESC";
}

$result = $conn->query($sql);

$products = array();
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $products[] = $row;
    }
}

echo json_encode([
    "success" => true,
    "count" => count($products),
    "products" => $products
]);

$conn->close();
?>
```

---

## Search Products Endpoint

### Location
```
C:\wamp64\www\ecommerce-api\api\search.php
```

### Code
```php
<?php
include '../config.php';

$search = isset($_GET['q']) ? $conn->real_escape_string($_GET['q']) : '';

if (!empty($search)) {
    $sql = "SELECT * FROM products 
            WHERE (name LIKE '%$search%' OR category LIKE '%$search%') 
            AND stock > 0 
            ORDER BY rating DESC";
    
    $result = $conn->query($sql);
    
    $products = array();
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            $products[] = $row;
        }
    }
    
    echo json_encode([
        "success" => true,
        "count" => count($products),
        "products" => $products
    ]);
} else {
    echo json_encode([
        "success" => false,
        "error" => "Search query is empty"
    ]);
}

$conn->close();
?>
```

---

## Usage Examples in React

### Fetch User Orders
```typescript
const getUserOrders = async (userId: number) => {
  const response = await fetch(
    `http://localhost/ecommerce-api/api/user-orders.php?user_id=${userId}`
  );
  const data = await response.json();
  return data;
};
```

### Get Product by ID
```typescript
const getProduct = async (productId: number) => {
  const response = await fetch(
    `http://localhost/ecommerce-api/api/product.php?id=${productId}`
  );
  const data = await response.json();
  return data;
};
```

### Search Products
```typescript
const searchProducts = async (query: string) => {
  const response = await fetch(
    `http://localhost/ecommerce-api/api/search.php?q=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data;
};
```

### Filter by Category
```typescript
const getProductsByCategory = async (category: string) => {
  const response = await fetch(
    `http://localhost/ecommerce-api/api/products-by-category.php?category=${encodeURIComponent(category)}`
  );
  const data = await response.json();
  return data;
};
```

---

## Complete API Reference

| Endpoint | Method | Parameters | Description |
|----------|--------|------------|-------------|
| `/products.php` | GET | - | Get all products |
| `/product.php` | GET | id | Get single product |
| `/products-by-category.php` | GET | category | Filter by category |
| `/search.php` | GET | q | Search products |
| `/register.php` | POST | name, email, password | Register user |
| `/login.php` | POST | email, password | Login user |
| `/orders.php` | POST | user_id, product_id, quantity | Create order |
| `/user-orders.php` | GET | user_id | Get user's orders |
| `/update-stock.php` | POST | product_id, quantity | Update stock |

---

## Testing with cURL

```bash
# Get all products
curl http://localhost/ecommerce-api/api/products.php

# Get product by ID
curl http://localhost/ecommerce-api/api/product.php?id=1

# Search products
curl http://localhost/ecommerce-api/api/search.php?q=laptop

# Register user
curl -X POST http://localhost/ecommerce-api/api/register.php \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@test.com","password":"test123"}'

# Login user
curl -X POST http://localhost/ecommerce-api/api/login.php \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"test123"}'

# Create order
curl -X POST http://localhost/ecommerce-api/api/orders.php \
  -H "Content-Type: application/json" \
  -d '{"user_id":1,"product_id":3,"quantity":1}'

# Get user orders
curl http://localhost/ecommerce-api/api/user-orders.php?user_id=1
```

---

These additional endpoints provide complete e-commerce functionality!
