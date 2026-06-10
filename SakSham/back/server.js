import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import userRouter from './routes/userRoute.js';
import connectDb from './config/db.js';
import documentRoutes from './routes/documentRoute.js';
import adminRouter from './routes/adminRoute.js';
import applyRouter from './routes/applyRoute.js';
import showScholarshipRouter from './routes/showScholarshipRoute.js';
import contactRouter from './routes/contactRoute.js';

dotenv.config();

const app = express();

connectDb();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  credentials: true,
}));

app.use(express.json());

// Rate limiting on auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  message: { success: false, message: 'Too many attempts. Please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.get('/', (req, res) => res.send('SAKSHAM API Running'));

app.use('/api/user', authLimiter, userRouter);
app.use('/api/documents', documentRoutes);
app.use('/api/admin', adminRouter);
app.use('/api/scholarships', applyRouter);
app.use('/api/profile', showScholarshipRouter);
app.use('/api/contact', contactRouter);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
