import mongoose from 'mongoose';

// Подключение к БД
const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${connect.connection.host}`)
  } catch (error) {
    console.error(`Error: ${error.message}`)
  }
}

export default connectDB;