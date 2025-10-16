// CartPage.jsx
import { ShoppingCart, Trash2, Home } from 'lucide-react';

export default function CartPage({ cart, onRemove, onUpdateQuantity, onNavigate }) {
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('shop')}
              className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-shadow"
            >
              <Home className="w-6 h-6 text-gray-700" />
            </button>
            <h1 className="text-4xl font-bold text-gray-800">Shopping Cart</h1>
          </div>
          <div className="bg-white px-4 py-2 rounded-full shadow-md">
            <span className="text-gray-600 font-semibold">{getTotalItems()} items</span>
          </div>
        </div>

        {/* Cart Content */}
        {cart.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <p className="text-2xl text-gray-500 mb-4">Your cart is empty</p>
            <button
              onClick={() => onNavigate('shop')}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Cart Items */}
            <div className="bg-white rounded-lg shadow-md divide-y">
              {cart.map((item, index) => (
                <div key={index} className="p-6 flex items-center gap-4">
                  <img 
                    src={item.image || 'https://via.placeholder.com/100'} 
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{item.description}</p>
                    <p className="text-xl font-bold text-purple-600">${item.price}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 w-8 h-8 rounded-lg flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <span className="text-lg font-semibold w-12 text-center">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 w-8 h-8 rounded-lg flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => onRemove(index)}
                    className="text-red-500 hover:text-red-700 transition-colors p-2"
                  >
                    <Trash2 className="w-6 h-6" />
                  </button>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-2xl font-semibold text-gray-700">Total:</span>
                <span className="text-3xl font-bold text-purple-600">${getTotalPrice()}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => onNavigate('shop')}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Continue Shopping
                </button>
                <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}