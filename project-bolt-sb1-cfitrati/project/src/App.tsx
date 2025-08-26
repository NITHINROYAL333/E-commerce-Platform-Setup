import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { products } from './data/products';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { useCartStore } from './store/cartStore';

function App() {
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const items = useCartStore(state => state.items);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <svg
              width="40"
              height="40"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-green-500"
            >
              {/* Two separated semicircles */}
              <path
                d="M 15,50 A 35,35 0 0 1 50,15"
                stroke="#15803d"
                strokeWidth="8"
                fill="none"
              />
              <path
                d="M 50,85 A 35,35 0 0 1 15,50"
                stroke="#15803d"
                strokeWidth="8"
                fill="none"
              />
              <path
                d="M 50,15 A 35,35 0 0 1 85,50"
                stroke="#15803d"
                strokeWidth="8"
                fill="none"
              />
              <path
                d="M 85,50 A 35,35 0 0 1 50,85"
                stroke="#15803d"
                strokeWidth="8"
                fill="none"
              />
              {/* Three lines */}
              <line
                x1="35"
                y1="35"
                x2="65"
                y2="35"
                stroke="#15803d"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="35"
                y1="50"
                x2="65"
                y2="50"
                stroke="#15803d"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="35"
                y1="65"
                x2="65"
                y2="65"
                stroke="#15803d"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
            <h1 className="text-3xl melting-text">
              Ecompostic
            </h1>
          </div>
          <button
            onClick={() => setIsCartOpen(!isCartOpen)}
            className="relative p-2 text-gray-600 hover:text-gray-900"
          >
            <ShoppingCart size={24} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      {!isCartOpen && (
        <div className="bg-green-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Small Changes, Big Impact-True Compost</h2>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Join the zero-waste movement with our curated collection of eco-friendly products
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {isCartOpen ? (
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Your Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-green-600 hover:text-green-700 flex items-center gap-2"
              >
                ← Back to Shopping
              </button>
            </div>
            <Cart />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">About Us</h3>
              <p className="text-gray-600">
                We're committed to making sustainable living accessible to everyone through eco-friendly products.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Our Promise</h3>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Sustainable Materials</li>
                <li>✓ Plastic-free Packaging</li>
                <li>✓ Carbon Neutral Shipping</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <p className="text-gray-600">
                Email: hello@ecompostic.com<br />
                Phone: (+91) 9686 128 163
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Address</h3>
              <address className="text-gray-600 not-italic">
                123 Eco Street<br />
                Green Valley, Earth City<br />
                Karnataka - 560001<br />
                India
              </address>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;