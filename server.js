import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import medRoutes from './routes/medicines.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/medalert_db')
  .then(()=> console.log('MongoDB connected'))
  .catch(e=> console.error('Mongo connect error', e));

app.use('/api/medicines', medRoutes);
app.get('/', (_req, res)=> res.json({ok:true, service:'medalert-backend'}));

const port = process.env.PORT || 5000;
app.listen(port, ()=> console.log('Backend on', port));
