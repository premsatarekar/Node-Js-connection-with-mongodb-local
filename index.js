const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 5000;

app.use(express.json());

const MONGO_URL = 'mongodb://127.0.0.1:27017/practical_db';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  age: {
    type: Number,
    required: true,
  },
});

const User = mongoose.model('User', userSchema);

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.post('/users', async (req, res) => {
  try {
    const { name, email, age } = req.body;

    if (!name || !email || age == null) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and age are required',
      });
    }

    const newUser = await User.create({
      name,
      email,
      age,
    });

    return res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: newUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Something went wrong',
      error: error.message,
    });
  }
});

app.get('/users', async (req, res) => {
  try {
    const users = await User.find();

    return res.status(200).json({
      success: true,
      message: 'Users fetched successfully',
      count: users.length,
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Something went wrong',
      error: error.message,
    });
  }
});

const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URL);

    console.log('MongoDB connected successfully');

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log('MongoDB connection failed');
    console.log(error.message);
  }
};

startServer();
