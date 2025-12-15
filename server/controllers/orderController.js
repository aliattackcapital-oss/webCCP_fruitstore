import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const placeOrder = async (req, res) => {
  try {
    const { items, address } = req.body;

    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product || !product.isAvailable || product.stock < item.qty) {
        return res.status(400).json({ 
          message: `Product ${product?.name || 'unknown'} unavailable or insufficient stock` 
        });
      }
      
      total += product.price * item.qty;
      orderItems.push({
        product: product._id,
        qty: item.qty
      });
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      total,
      address
    });

    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.qty }
      });
    }

    await order.populate('items.product', 'name price image');
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'name price image')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

