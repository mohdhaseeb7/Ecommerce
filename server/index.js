import express from 'express'
import dbCOnnect from './utils/dbConnect.js'

const app = express()

app.get('/', (req, res) => {
    res.send('server is running')
})

app.listen(3000, () => {
    console.log('server is running');
})