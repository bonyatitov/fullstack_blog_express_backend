import express from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import connectDB from './dbConnect.js';
dotenv.config();

const app = express();
app.use(express.json());
connectDB()

app.get('/', (req, res) => {
  res.send('Hello world!');
});


app.post('/auth/login', (req, res) => {
  console.log(req.body);
  
  const token = jwt.sign({
    email: req.body.email,
    fullName: 'Вася пупкин',
  }, 'secret123');

  res.json({
    success: true,
    token,
  });
})

app.listen(4444, (err) => {
  if (err) {
    console.log(err);
  } 

  console.log('Server - OK');
})