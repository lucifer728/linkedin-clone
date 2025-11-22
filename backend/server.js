const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/linkedin_clone';

mongoose.connect(MONGO)
  .then(()=> console.log('MongoDB connected'))
  .catch(err=> console.error('MongoDB connect error:', err.message));

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

app.get('/', (req,res)=> res.send('LinkedIn Clone API is running'));

app.listen(PORT, ()=> console.log('Server running on port', PORT));
