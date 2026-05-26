import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const db = process.env.MONGO_URL

const dbCOnnect = async() => {
    try {
        await mongoose.connect(db)
        console.log('DB connected successfully');
    } catch (error) {
        console.log('DB could not connect');
        console.log(error);
    }
}

dbCOnnect()
export default dbCOnnect