import express from 'express'
import './configs/dbConnect.js'
import authRouter from './routes/authroutes.js'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import categoryRouter from './routes/category.routes.js'
import productRouter from './routes/product.routes.js'
import cartRouter from './routes/cart.routes.js'

dotenv.config()
const PORT = process.env.PORT 

const app = express()

// middlewares
app.use(cors())
app.use(cookieParser())
app.use(express.json())

// routes
app.use('/api/auth/',authRouter)
app.use('/api/category', categoryRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)

// err handler

// server
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
})