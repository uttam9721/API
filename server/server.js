import express from 'express'
import connectDB from './config/db.js';
// import {registerUser} from './controllers/user.controller.js';
import userRoutes from './routes/user.routes.js';
import profileRoutes from './routes/profile.routes.js';
import userActionRoutes from './routes/userAction.routes.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import cors from "cors";

const app = express();
import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT || 8080;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
await connectDB();
app.use(express.json());


app.get('/', (req, res) => {
    res.send('API is running...');
})

app.use(apiLimiter);
app.use('/api/auth', userRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/user', userActionRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})