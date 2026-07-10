const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');

const cors = require('cors');
app.use(cors({ 
  origin: function (origin, callback) {
    const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5176', 'http://localhost:5177', 'http://localhost:5178'];
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true 
}));

app.use(cookieParser());
app.use(express.json());
const authRoutes = require('./routes/auth.routes');
const interviewRoutes = require('./routes/interview.routes');
app.use('/api/auth', authRoutes);
app.use('/api/interview', interviewRoutes);



module.exports= app;