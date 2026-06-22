const Order = require('../models/Order');

// @desc    Create new custom jewelry order request
// @route   POST /api/orders
// @access  Public
const createOrder = async (req, res) => {
    try {
        const {
            customer_name,
            contact_number,
            gold_weight_grams,
            gold_carat,
            jewelry_type,
            has_gemstone,
            gemstone_type,
            gemstone_carat,
            custom_design_required,
            design_image
        } = req.body;

        const order = new Order({
            customer_name,
            contact_number,
            gold_weight_grams,
            gold_carat,
            jewelry_type,
            has_gemstone,
            gemstone_type,
            gemstone_carat,
            custom_design_required,
            design_image
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Public (should probably be protected in a real app)
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).sort({ created_at: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single order by ID
// @route   GET /api/orders/:id
// @access  Public
const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        
        if (order) {
            res.json(order);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createOrder,
    getOrders,
    getOrderById
};
