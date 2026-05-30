import express from 'express'
import router from './routes.js';

const app = express()

const PORT = 5000 

app.use(express.json());

app.use("/api/auth", router);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})
