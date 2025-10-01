import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import path from 'path'
import userRouter from './routers/userRouter'
import exerciseRoutes from './routers/exerciseRoutes'
import { setupSwagger } from './swagger';

dotenv.config({ path: path.resolve(__dirname, '../.env') })

const app = express()
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}))
app.use(cookieParser())
app.use(express.json())
setupSwagger(app);


const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/soloLevelingSystem'; 

mongoose.connect(mongoURI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err))

app.use('/api', userRouter)
app.use('/api', exerciseRoutes)

app.listen(3000, () => {
  console.log('Server running on port 3000')
  console.log('Swagger docs available at http://localhost:3000/api-docs');
})
