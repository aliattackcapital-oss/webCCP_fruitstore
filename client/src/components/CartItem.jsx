import { useCart } from '../contexts/CartContext';

const CartItem = ({ item }) => {
  const { updateQty, removeItem } = useCart();

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow">
      <img
        src={item.product.image}
        alt={item.product.name}
        className="w-20 h-20 object-cover rounded"
      />
      <div className="flex-1">
        <h3 className="font-semibold">{item.product.name}</h3>
        <p className="text-gray-600">${item.product.price}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQty(item.product._id, item.qty - 1)}
          className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
        >
          -
        </button>
        <span className="w-8 text-center">{item.qty}</span>
        <button
          onClick={() => updateQty(item.product._id, item.qty + 1)}
          className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
        >
          +
        </button>
      </div>
      <div className="text-lg font-semibold">
        ${(item.product.price * item.qty).toFixed(2)}
      </div>
      <button
        onClick={() => removeItem(item.product._id)}
        className="text-red-500 hover:text-red-700"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;

