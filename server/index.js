import express from 'express'
import dbCOnnect from './utils/dbConnect.js'
import authRouter from './routes/authroutes.js'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'

dotenv.config()
const PORT = process.env.PORT 

const app = express()
app.use(cookieParser())

app.use(express.json())

app.use('/api/auth/',authRouter)

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
})