import express from 'express';
import cors from 'cors';
import blogRouter from './controllers/blogs.js';
import userRouter from './controllers/users.js';
import loginRouter from './controllers/login.js';
import mongoose from 'mongoose';
import { MONGO_URI } from './utils/config.js';
import errorHandler, { tokenExtractor, userExtractor } from './utils/middleware.js';

const app = express();

const mongoUrl = MONGO_URI
mongoose.connect(mongoUrl)

mongoose.connection.on('connected', () => {
  console.log('Connected to MongoDB');
});
mongoose.connection.on('error', (err) => {
  console.error('Error connecting to MongoDB:', err.message);
});

// Middleware
app.use(cors())
app.use(express.json())
app.use(tokenExtractor)
app.use(userExtractor)

// Routes from the application
app.use('/api/blogs', blogRouter)
app.use('/api/users', userRouter)
app.use('/api/login', loginRouter)

// Error handler
app.use(errorHandler)

export default app;