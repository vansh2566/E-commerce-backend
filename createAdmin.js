import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './src/models/User.js';

// Load environment variables
dotenv.config();

const createAdminUser = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    // Admin user data
    const adminData = {
      name: 'Vansh Sharma',
      email: 'vanshsharma77v@gmail.com',
      password: 'vansh123',
      role: 'admin',
    };

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminData.email });

    if (existingAdmin) {
      console.log('⚠️  Admin user already exists!');
      console.log('Email:', existingAdmin.email);
      console.log('Role:', existingAdmin.role);
      
      // Update to admin if not already
      if (existingAdmin.role !== 'admin') {
        existingAdmin.role = 'admin';
        await existingAdmin.save();
        console.log('✅ User updated to admin role!');
      }
    } else {
      // Create new admin user
      const admin = await User.create(adminData);
      console.log('✅ Admin user created successfully!');
      console.log('Email:', admin.email);
      console.log('Password: admin123');
      console.log('Role:', admin.role);
    }

    console.log('\n📝 Admin Login Credentials:');
    console.log('Email: vanshsharma77v@gmail.com');
    console.log('Password: vansh123');
    console.log('\n🌐 Login at: http://localhost:3000/login');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

createAdminUser();
