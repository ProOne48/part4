import express from 'express';
import cors from 'cors';
import blogRouter from './controllers/blogs.js';
import mongoose from 'mongoose';
import { MONGO_URI } from './utils/config.js';
const app = express();

const mongoUrl = MONGO_URI
mongoose.connect(mongoUrl)

app.use(cors())
app.use(express.json())

app.use('/api/blogs', blogRouter)

export default app;