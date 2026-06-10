import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import dotenv from 'dotenv';
import userModel from './models/userModel.js';
import scholarship from './models/ScholarshipModel.js';

dotenv.config();

const seed = async () => {
  await mongoose.connect(`${process.env.mongoUrl}/Hackthondata`);
  console.log('Connected to DB');

  await userModel.deleteMany({ email: { $in: ['rahul@example.com', 'priya@example.com', 'amit@example.com'] } });

  const salt = await bcryptjs.genSalt(10);
  const users = [
    { name: 'Rahul Sharma', email: 'rahul@example.com', phone: 9876543210, password: await bcryptjs.hash('password123', salt) },
    { name: 'Priya Patel', email: 'priya@example.com', phone: 9876543211, password: await bcryptjs.hash('password123', salt) },
    { name: 'Amit Kumar', email: 'amit@example.com', phone: 9876543212, password: await bcryptjs.hash('password123', salt) },
  ];
  await userModel.insertMany(users);
  console.log('✅ Seeded 3 demo users (password: password123)');

  // Seed scholarships if none exist
  const count = await scholarship.countDocuments();
  if (count === 0) {
    await scholarship.insertMany([
      {
        name: 'Merit Scholarship 2025',
        eligibility: 'Students with 80%+ in 12th grade',
        criteria: 'Academic excellence in science stream',
        amount: 50000,
        dateFrom: new Date('2025-01-01'),
        dateTo: new Date('2025-12-31'),
      },
      {
        name: 'SC/ST Welfare Scholarship',
        eligibility: 'SC/ST students with valid caste certificate',
        criteria: 'Annual family income below 2.5 LPA',
        amount: 30000,
        dateFrom: new Date('2025-03-01'),
        dateTo: new Date('2025-11-30'),
      },
      {
        name: 'Girls Education Fund',
        eligibility: 'Female students pursuing UG/PG',
        criteria: 'Minimum 60% in previous exam',
        amount: 25000,
        dateFrom: new Date('2025-04-01'),
        dateTo: new Date('2025-10-31'),
      },
    ]);
    console.log('✅ Seeded 3 demo scholarships');
  } else {
    console.log('ℹ️  Scholarships already exist, skipping');
  }

  await mongoose.disconnect();
  console.log('Done!');
};

seed().catch(err => { console.error(err); process.exit(1); });
