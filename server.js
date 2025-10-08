const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const infoRoutes = require('./routes/info');

dotenv.config();

const app = express();

const protect = async (req, res, next) => {
  let token = null;

  if (req.headers.authorization) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.query.token) {
    token = req.query.token;
  }

  if (!token) return res.status(401).json({ message: 'Not authorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
      return res.status(401).json({ message: 'Invalid JWT.' });
    }

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};


app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/info', protect, infoRoutes);

app.listen(8080, () => console.log('Server running on port 8080'));
