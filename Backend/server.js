import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productsRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import addressRoutes from './routes/address.js';
import orderRoutes from './routes/order.js';
import dotenv from "dotenv";

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());        
app.use('/api/auth',authRoutes);
app.use('/api/products',productRoutes);
app.use('/api/cart',cartRoutes);
app.use('/api/address',addressRoutes);
app.use('/api/order',orderRoutes);

app.get('/',(req,res)=>{
    res.send("App is listening 😉");
})


app.get("/products", async (req, res) => {
  const products = await Product.find()
  res.json(products)
})


connectDB();

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`App is listening on port ${PORT}`);
});