const jwt = require('jsonwebtoken')
const User = require('../models/User')

module.exports = async (req, res, next) => {
  const token = req.header('Authorization')
  if (!token) return res.status(401).send('Access denied')

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded._id)

    // 🔐 token must match DB (single device rule)
    if (!user || user.token !== token) {
      return res.status(401).send('Session expired')
    }

    req.user = user
    next()
  } catch (err) {
    res.status(401).send('Invalid token')
  }
}
