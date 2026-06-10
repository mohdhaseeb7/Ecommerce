import express from 'express'
import dbCOnnect from './utils/dbConnect.js'
import authRouter from './routes/authroutes.js'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import categoryRouter from './routes/category.routes.js'
import productRouter from './routes/product.routes.js'
import cartRouter from './routes/cart.routes.js'

dotenv.config()
const PORT = process.env.PORT 

const app = express()
app.use(cookieParser())

app.use(express.json())

app.use('/api/auth/',authRouter)
app.use('/api/category', categoryRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
})