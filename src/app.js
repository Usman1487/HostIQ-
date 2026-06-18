import express from 'express';
import cookieParser from 'cookie-parser'
import cors from 'cors';
import userRoutes from './routes/userRouter.js';
import propertiesRoutes from './routes/propertyRouter.js'
import bookingRoutes from './routes/bookingRouter.js'

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,               
}));

app.use(cookieParser());
app.use(express.json());

app.get('/', (req,res) => {
    res.send("Hello World");
})

app.use('/api/user', userRoutes);
app.use('/api/properties', propertiesRoutes);
app.use('/api/booking', bookingRoutes);

export default app;