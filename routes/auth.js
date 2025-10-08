const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

router.get('/instagram/callback', async (req, res) => {
  const userId = 12345;

  const jwtToken = jwt.sign(
    { userId },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.json({
    token: jwtToken
  });
});

module.exports = router;
