import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import linkRoutes from './routes/link.routes.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 8000;

connectDB();
app.use(express.json());
app.use('/api/links', linkRoutes);

app.get('/', (_, res) => res.send("Backend is running"));

app.listen(port, () =>
    console.log(`Server is running on port ${port}`)
);