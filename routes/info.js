const express = require('express');
const router = express.Router();

router.get('/hello-world', async (req, res) => {
  res.json({
    message: "HelloWorld!"
  });
});

module.exports = router;
