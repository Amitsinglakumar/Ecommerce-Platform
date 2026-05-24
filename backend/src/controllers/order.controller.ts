import { Response, NextFunction } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';

export const createOrder = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<any> => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    let totalAmount = 0;
    const orderItems = [];
    
    for (const item of items) {
      const product: any = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.productId} not found` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
      }
      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;
      orderItems.push({
        product: product._id,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
        subtotal,
      });
      product.stock -= item.quantity;
      await product.save();
    }
    
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount,
      shippingAddress,
      paymentMethod,
    });
    
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

export const getMyOrders = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 as any });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<any> => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<any> => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    order.status = req.body.status;
    if (req.body.status === 'delivered') {
      order.deliveredAt = new Date();
    }
    await order.save();
    res.json(order);
  } catch (error) {
    next(error);
  }
};

export const getAllOrders = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 as any });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};
