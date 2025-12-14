import express from 'express';
import router from './routes/routes.js'
import dotenv from 'dotenv';
import requestTracker from './middlewares/requestTracker.js';

dotenv.config();
const app = express(); 

app.use(express.json());
app.use(requestTracker);

const PORT = 3000;

app.use('/', router);

app.listen(PORT, ()=>{
    console.log(`server started at port ${PORT}`)
})