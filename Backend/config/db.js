import mongoose from 'mongoose';


const connectDB = async () => {
  try {
    console.log(process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MONGODB connect successfully");
  } catch (error) {
    console.log(`Error ${error.message}`);
  }
};
export default connectDB;