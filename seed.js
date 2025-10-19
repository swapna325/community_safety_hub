// seed.js - Populate MongoDB with dummy users and SOS alerts
require('dotenv').config();
const mongoose = require('mongoose');

// Import SOS model
const SOS = require('./models/sosModel');

// Create a simple User model for testing
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: { type: String, enum: ['citizen', 'responder', 'admin'] },
  verified: { type: Boolean, default: true },
});
const User = mongoose.model('User', userSchema);

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✅ MongoDB Connected for seeding'))
  .catch((err) => console.log('❌ MongoDB Connection Error:', err.message));

// Seed function
async function seedDatabase() {
  try {
    // Clear existing data
    await SOS.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared old data');

    // Insert dummy users
    const users = await User.insertMany([
      { name: 'Alice', email: 'alice@example.com', role: 'citizen' },
      { name: 'Bob', email: 'bob@example.com', role: 'citizen' },
      { name: 'Charlie', email: 'charlie@example.com', role: 'responder' },
      { name: 'Diana', email: 'diana@example.com', role: 'responder' },
      { name: 'Admin', email: 'admin@example.com', role: 'admin' },
    ]);
    console.log('Inserted dummy users');

    // Insert dummy SOS alerts
    const sosAlerts = await SOS.insertMany([
      {
        reporterName: 'Alice',
        type: 'medical',
        location: { lat: 12.9716, lng: 77.5946 },
        description: 'Person fainted near bus stop',
      },
      {
        reporterName: 'Bob',
        type: 'crime',
        location: { lat: 12.9352, lng: 77.6245 },
        description: 'Suspicious activity in the neighborhood',
      },
      {
        reporterName: 'Alice',
        type: 'fire',
        location: { lat: 12.9279, lng: 77.6271 },
        description: 'Small fire in a shop',
      },
    ]);
    console.log('Inserted dummy SOS alerts');

    console.log('✅ Database seeding completed');
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding error:', err);
    await mongoose.connection.close();
    process.exit(1);
  }
}

// Run the seeding script
seedDatabase();
