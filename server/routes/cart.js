const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Cart = require('../models/Cart');

// @route   POST api/cart
// @desc    Add item to cart
// @access  Private
router.post('/', auth, async (req, res) => {
    try {
        const { serviceId, title, provider, price, quantity, icon } = req.body;
        const userId = req.user.userId;

        // Check if item already exists in cart limits
        let cartItem = await Cart.findOne({ user: userId, serviceId });

        if (cartItem) {
            // Increment logic if already exists
            cartItem.quantity += (quantity || 1);
            await cartItem.save();
            return res.json(cartItem);
        }

        cartItem = new Cart({
            user: userId,
            serviceId,
            title,
            provider,
            price,
            quantity: quantity || 1,
            icon
        });

        await cartItem.save();
        res.status(201).json(cartItem);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/cart
// @desc    Get all user cart items
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const cartItems = await Cart.find({ user: req.user.userId }).sort({ dateAdded: -1 });
        res.json(cartItems);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/cart/:id
// @desc    Update cart item quantity
// @access  Private
router.put('/:id', auth, async (req, res) => {
    try {
        const { quantity } = req.body;
        
        let cartItem = await Cart.findById(req.params.id);
        if (!cartItem) return res.status(404).json({ msg: 'Cart item not found' });

        // Make sure user owns this cart item
        if (cartItem.user.toString() !== req.user.userId) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        cartItem.quantity = Math.max(1, quantity);
        await cartItem.save();

        res.json(cartItem);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/cart/:id
// @desc    Delete cart item
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        const cartItem = await Cart.findById(req.params.id);
        if (!cartItem) return res.status(404).json({ msg: 'Cart item not found' });

        // Make sure user owns this cart item
        if (cartItem.user.toString() !== req.user.userId) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        await cartItem.deleteOne();

        res.json({ msg: 'Item removed from cart' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Cart item not found' });
        }
        res.status(500).send('Server Error');
    }
});

module.exports = router;
