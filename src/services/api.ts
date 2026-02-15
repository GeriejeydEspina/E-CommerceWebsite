// API Service for connecting React Frontend to WAMPP/phpMyAdmin Backend
// Instructions: See DATABASE_SETUP_GUIDE.md for complete setup

const API_BASE_URL = 'http://localhost/ecommerce-api/api';

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
  status: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  rating: number;
}

export interface Order {
  id: number;
  user_id: number;
  product_id: number;
  quantity: number;
  total_price: number;
  order_date: string;
}

export const api = {
  /**
   * Fetch all products from the database
   * Endpoint: GET /api/products.php
   */
  getProducts: async (): Promise<Product[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/products.php`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      // Ensure we return an array even if API returns something else
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error('Error fetching products:', error);
      // Return empty array instead of throwing to prevent app crash
      return [];
    }
  },

  /**
   * Register a new user
   * Endpoint: POST /api/register.php
   */
  register: async (name: string, email: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/register.php`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error registering user:', error);
      throw error;
    }
  },

  /**
   * Login existing user
   * Endpoint: POST /api/login.php
   */
  login: async (email: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/login.php`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  },

  /**
   * Create a new order
   * Endpoint: POST /api/orders.php
   */
  createOrder: async (userId: number, productId: number, quantity: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders.php`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({ 
          user_id: userId, 
          product_id: productId, 
          quantity 
        })
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },

  /**
   * Get user orders
   * Endpoint: GET /api/user-orders.php?user_id=X
   */
  getUserOrders: async (userId: number): Promise<Order[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/user-orders.php?user_id=${userId}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching user orders:', error);
      throw error;
    }
  }
};

// Example Usage in React Component:
// 
// import { api } from '@/services/api';
// 
// // Fetch products on component mount
// useEffect(() => {
//   const loadProducts = async () => {
//     const products = await api.getProducts();
//     setProducts(products);
//   };
//   loadProducts();
// }, []);
//
// // Handle user login
// const handleLogin = async (email: string, password: string) => {
//   const result = await api.login(email, password);
//   if (result.success) {
//     setUser(result.user);
//   }
// };
//
// // Create order when user adds to cart
// const handleAddToCart = async (productId: number) => {
//   const result = await api.createOrder(userId, productId, 1);
//   if (result.success) {
//     console.log('Order created:', result.order_id);
//   }
// };
