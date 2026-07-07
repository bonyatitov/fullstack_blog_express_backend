import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import connectDB from './dbConnect.js';
import { registerValidation } from './validations/auth.js'
import { body, validationResult } from 'express-validator';
import UserModel from './models/User.js';
dotenv.config();

const app = express();
app.use(express.json());
connectDB()



app.post('/auth/registration', registerValidation, async (req, res) => {
  console.log(req.body)

  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array());
    }

    const password = req.body.password;
    const salt = await bcrypt.genSalt(10)
    const passwordHash = await bcrypt.hash(password, salt);

    const doc = new UserModel({
      email: req.body.email,
      fullName: req.body.fullName,
      avatarUrl: req.body.avatarUrl,
      passwordHash,
    });

    const user = await doc.save();
    const token =  jwt.sign({
      _id: user._id,
    }, 
    'secret123',
    {
      expiresIn: '30d',
    },
    );

    const { hash, ...userData } = user._doc;

    res.json({
      ...userData,
      token,
    });
    
  } catch(err) {
    console.log(err);

    res.status(500).json({
      message: 'не удалось зарегистрироваться',
    })
  }
});

app.listen(4444, (err) => {
  if (err) {
    console.log(err);
  } 

  console.log('Server - OK');
})