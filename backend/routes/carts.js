const router = require('express').Router()
const Cart = require('../models/Cart')
const auth = require('../middleware/auth')

// Add item to cart
router.post('/', auth, async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id })

  if (!cart) {
    cart = new Cart({
      user: req.user._id,
      items: []
    })
  }

  cart.items.push(req.body.itemId)
  await cart.save()

  res.send(cart)
})

// Get cart
router.get('/', auth, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items')
  res.send(cart)
})

module.exports = router
