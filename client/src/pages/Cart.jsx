import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { items, getTotal } = useCart();
  const navigate = useNavigate();

  const handleProceedToCheckout = () => {
    const message = `Proceeding to checkout with ${items.length} item(s). Total: $${getTotal().toFixed(2)}`;
    alert(message);
    console.log('Checkout initiated:', {
      itemCount: items.length,
      total: getTotal().toFixed(2),
      items: items.map(item => ({
        product: item.product.name,
        quantity: item.qty,
        price: item.product.price
      }))
    });
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8 text-center">Your Cart</h1>
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg max-w-md mx-auto">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-xl text-gray-600 mb-6">Your cart is empty</p>
            <Link
              to="/"
              className="inline-block bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
          Your <span className="text-green-600">Cart</span>
        </h1>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          <div className="md:col-span-2 space-y-4">
            {items.map((item) => (
              <CartItem key={item.product._id} item={item} />
            ))}
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-xl h-fit sticky top-4">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between font-bold text-xl text-gray-900">
                  <span>Total</span>
                  <span className="text-green-600">${getTotal().toFixed(2)}</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleProceedToCheckout}
              className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white text-center py-3 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

