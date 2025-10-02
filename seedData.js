const mongoose = require('mongoose');
const Role = require('./models/Role');
const User = require('./models/User');
require('dotenv').config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await Role.deleteMany({});
    await User.deleteMany({});

    // Create common roles
    const adminRole = await Role.create({
      name: 'Admin',
      description: 'Administrator with full system access'
    });

    const managerRole = await Role.create({
      name: 'Manager',
      description: 'Manager with team management privileges'
    });

    const moderatorRole = await Role.create({
      name: 'Moderator',
      description: 'Moderator with content management access'
    });

    const editorRole = await Role.create({
      name: 'Editor',
      description: 'Editor with content creation and editing rights'
    });

    const userRole = await Role.create({
      name: 'User',
      description: 'Regular user with basic access'
    });

    const guestRole = await Role.create({
      name: 'Guest',
      description: 'Guest user with read-only access'
    });

    const supportRole = await Role.create({
      name: 'Support',
      description: 'Support staff with customer service access'
    });

    const analystRole = await Role.create({
      name: 'Analyst',
      description: 'Data analyst with reporting access'
    });

    console.log('Roles created successfully');

    // Create sample users
    const users = [
      {
        username: 'admin',
        password: 'admin123',
        email: 'admin@example.com',
        fullName: 'System Administrator',
        role: adminRole._id,
        status: true
      },
      {
        username: 'manager1',
        password: 'manager123',
        email: 'manager@example.com',
        fullName: 'Project Manager',
        role: managerRole._id,
        status: true
      },
      {
        username: 'lhpnam',
        password: 'nam123',
        email: 'lhpnam@example.com',
        fullName: 'Luu Hoang Phuong Nam',
        role: userRole._id,
        status: false
      },
      {
        username: 'moderator1',
        password: 'mod123',
        email: 'mod@example.com',
        fullName: 'Content Moderator',
        role: moderatorRole._id,
        status: true
      },
      {
        username: 'editor1',
        password: 'edit123',
        email: 'editor@example.com',
        fullName: 'Content Editor',
        role: editorRole._id,
        status: true
      },
      {
        username: 'support1',
        password: 'support123',
        email: 'support@example.com',
        fullName: 'Customer Support',
        role: supportRole._id,
        status: true
      },
      {
        username: 'guest1',
        password: 'guest123',
        email: 'guest@example.com',
        fullName: 'Guest User',
        role: guestRole._id,
        status: false
      }
    ];

    await User.create(users);
    console.log('Users created successfully');

    console.log('Seed data completed!');
    process.exit(0);

  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();