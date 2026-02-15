import { useState, useEffect } from 'react';
import { Header } from '@/app/components/Header';
import { AuthModal } from '@/app/components/AuthModal';
import { ProductCard, Product } from '@/app/components/ProductCard';
import { api, Product as ApiProduct } from '@/services/api';
import { mockProducts } from '@/app/data/mockData';
import { Button } from '@/app/components/ui/button';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import { toast, Toaster } from 'sonner';

export default function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userId, setUserId] = useState<number | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch products from database on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const data = await api.getProducts();
        // Check if data is an array with items
        if (Array.isArray(data) && data.length > 0) {
          // Map API products to match ProductCard interface (add image URLs)
          const productsWithImages: Product[] = data.map((product: ApiProduct) => ({
            ...product,
            image: getProductImage(product.id, product.name)
          }));
          setProducts(productsWithImages);
        } else {
          // Fallback: use mock data when DB is empty or API unavailable
          setProducts(mockProducts as Product[]);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        // Fallback to mock data when API is unreachable (e.g. WAMP not running)
        setProducts(mockProducts as Product[]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Helper: get image URL by product name so each product shows the correct image (name-based, works with API or mock)
  const getProductImage = (_id: number, name: string): string => {
    const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1717996563514-e3519f9ef9f7?w=1080&q=80';
    const n = (s: string) => s.toLowerCase().trim();
    const byName: Record<string, string> = {
      [n('Premium Wireless Headphones')]: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1080&q=80',
      [n('Luxury Smart Watch')]: 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?w=1080&q=80',
      [n('Latest Smartphone')]: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1080&q=80',
      [n('Ultra HD Camera')]: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1080&q=80',
      [n('Professional Laptop')]: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1080&q=80',
      [n('Gaming Console Pro')]: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=1080&q=80',
      [n('Smart Tablet')]: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1080&q=80',
      [n('Voice Assistant Speaker')]: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=1080&q=80',
      [n('Fitness Tracker Band')]: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=1080&q=80',
      [n('Modern Tech Bundle')]: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1080&q=80',
    };
    if (byName[n(name)]) return byName[n(name)];
    const keywords: [string[], string][] = [
      [['headphone', 'headset', 'audio'], 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1080&q=80'],
      [['watch', 'wearable'], 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?w=1080&q=80'],
      [['phone', 'smartphone'], 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1080&q=80'],
      [['camera'], 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1080&q=80'],
      [['laptop', 'computer'], 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1080&q=80'],
      [['gaming', 'console'], 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=1080&q=80'],
      [['tablet'], 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1080&q=80'],
      [['speaker', 'assistant'], 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=1080&q=80'],
      [['fitness', 'tracker', 'band'], 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=1080&q=80'],
    ];
    const lower = name.toLowerCase();
    for (const [words, url] of keywords) if (words.some((w) => lower.includes(w))) return url;
    return DEFAULT_IMAGE;
  };

  const handleLogin = async (email: string, password: string, name?: string) => {
    try {
      const result = name
        ? await api.register(name, email, password)  // Sign up
        : await api.login(email, password);            // Sign in

      if (result.success) {
        const user = result.user || { id: result.user_id, name: name || email.split('@')[0], email };
        setIsLoggedIn(true);
        setUserName(user.name);
        setUserId(user.id);
        setIsAuthOpen(false);
        toast.success(`Welcome ${user.name}!`, {
          description: 'You have successfully logged in.',
        });
      } else {
        toast.error(result.error || 'Authentication failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Connection error. Check if WAMP is running.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setCartCount(0);
    toast.info('You have been logged out.');
  };

  const handleAddToCart = async (product: Product) => {
    if (!isLoggedIn || !userId) {
      handleAuthRequired();
      return;
    }

    try {
      const result = await api.createOrder(userId, product.id, 1);
      if (result.success) {
        setCartCount(prev => prev + 1);
        toast.success('Added to cart!', {
          description: `${product.name} has been added to your cart.`,
        });
      } else {
        toast.error(result.error || 'Failed to add to cart');
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      toast.error('Connection error. Check if WAMP is running.');
    }
  };

  const handleAuthRequired = () => {
    setIsAuthOpen(true);
    toast.info('Please sign in to continue shopping');
  };

  // Render nothing if there's a critical error (shouldn't happen, but safety check)
  if (typeof window === 'undefined') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" richColors />
      
      <Header
        onAuthOpen={() => setIsAuthOpen(true)}
        cartCount={cartCount}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        userName={userName}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
      />

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Discover Amazing
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Tech Products
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl">
                Shop the latest gadgets and electronics with unbeatable prices. 
                Free shipping on orders over ₱5,000.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => {
                    const element = document.getElementById('products');
                    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  size="lg"
                  className="flex items-center space-x-2"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
                {!isLoggedIn && (
                  <Button
                    onClick={() => setIsAuthOpen(true)}
                    variant="outline"
                    size="lg"
                  >
                    Sign Up for Deals
                  </Button>
                )}
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full blur-3xl opacity-20"></div>
                <img
                  src="https://images.unsplash.com/photo-1717996563514-e3519f9ef9f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlbGVjdHJvbmljcyUyMGdhZGdldHN8ZW58MXx8fHwxNzY4OTA3NTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Hero"
                  className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="featured" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Get your orders delivered within 2-3 business days</p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-600">Your transactions are protected with bank-level security</p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <Truck className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">Free shipping on all orders over ₱5,000</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600">
              Discover our handpicked selection of premium tech products
            </p>
          </div>
          
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No products found. Make sure the database is populated.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  isLoggedIn={isLoggedIn}
                  onAuthRequired={handleAuthRequired}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Stay Connected</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive deals and new product announcements
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2026 ShopHub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
