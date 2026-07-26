const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('./models/Admin');

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    
    // Check if admin already exists
    const adminExists = await Admin.findOne({ email: 'admin@leaddesk.com' });
    
    if (adminExists) {
      console.log('Admin user already exists!');
      process.exit(0);
    }
    
    const admin = await Admin.create({
      email: 'admin@leaddesk.com',
      password: 'password123',
    });
    
    console.log(`Admin user created successfully! Email: ${admin.email}`);
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();
