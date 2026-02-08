const router = require('express').Router()
const Order = require('../models/Order')
const Cart = require('../models/Cart')
const auth = require('../middleware/auth')

// Create order from cart
router.post('/', auth, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id })

  if (!cart || cart.items.length === 0) {
    return res.status(400).send('Cart is empty')
  }

  const order = new Order({
    user: req.user._id,
    items: cart.items
  })

  await order.save()

  cart.items = []
  await cart.save()

  res.send({
    message: 'Order successful',
    orderId: order._id
  })
})

// List orders
router.get('/', auth, async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
  res.send(orders)
})

module.exports = router
