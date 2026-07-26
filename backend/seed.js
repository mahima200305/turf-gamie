// dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Turf = require('./models/Turf');
const Booking = require('./models/Booking');

dotenv.config();

const turfsData = [
  {
    name: 'TurfGamie Arena - Pitch A (Football)',
    location: 'Gachibowli, Hyderabad',
    sport: 'Football',
    priceMorning: 1200,
    priceEvening: 1800,
    description: 'Premium FIFA-standard 7v7 Astroturf pitch. Features high-intensity LED floodlights, professional dugout, and spectators stand. Perfect for intensive football action.',
    images: [
      'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80'
    ],
    availableSlots: [
      '06:00 AM - 07:00 AM',
      '07:00 AM - 08:00 AM',
      '08:00 AM - 09:00 AM',
      '04:00 PM - 05:00 PM',
      '05:00 PM - 06:00 PM',
      '06:00 PM - 07:00 PM',
      '07:00 PM - 08:00 PM',
      '08:00 PM - 09:00 PM',
      '09:00 PM - 10:00 PM'
    ],
    rating: 4.8
  },
  {
    name: 'TurfGamie Box Cricket Arena',
    location: 'Gachibowli, Hyderabad',
    sport: 'Cricket',
    priceMorning: 1400,
    priceEvening: 2000,
    description: 'Indoor box cricket arena with high-net enclosure. Includes premium turf pitch, cricket gear (bats, balls, wickets), and excellent side-line seating. Ideal for corporate matches and weekend group games.',
    images: [
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1624526261116-fa3d20fe5291?auto=format&fit=crop&w=800&q=80'
    ],
    availableSlots: [
      '06:00 AM - 07:00 AM',
      '07:00 AM - 08:00 AM',
      '08:00 AM - 09:00 AM',
      '09:00 AM - 10:00 AM',
      '03:00 PM - 04:00 PM',
      '04:00 PM - 05:00 PM',
      '05:00 PM - 06:00 PM',
      '06:00 PM - 07:00 PM',
      '07:00 PM - 08:00 PM',
      '08:00 PM - 09:00 PM',
      '09:00 PM - 10:00 PM'
    ],
    rating: 4.7
  },
  {
    name: 'Championship Multisport Turf',
    location: 'Madhapur, Hyderabad',
    sport: 'Volleyball',
    priceMorning: 900,
    priceEvening: 1500,
    description: 'Versatile sports surface configurable for Futsal, Volleyball, or Badminton. Features shock-absorbing underlayment and high-performance bounce. Changing rooms and mineral water station available.',
    images: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=800&q=80'
    ],
    availableSlots: [
      '07:00 AM - 08:00 AM',
      '08:00 AM - 09:00 AM',
      '09:00 AM - 10:00 AM',
      '04:00 PM - 05:00 PM',
      '05:00 PM - 06:00 PM',
      '06:00 PM - 07:00 PM',
      '07:00 PM - 08:00 PM',
      '08:00 PM - 09:00 PM'
    ],
    rating: 4.5
  },
  {
    name: 'TurfGamie Premier Football Ground',
    location: 'Jubilee Hills, Hyderabad',
    sport: 'Football',
    priceMorning: 2000,
    priceEvening: 3000,
    description: 'Massive full-sized football pitch with premium FIFA Pro grass. Includes standard goal posts, lines marking, electronic scoreboard, and massive seating capacity. Ideal for tournaments and professional leagues.',
    images: [
      'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504305754058-2f08ccd89a0a?auto=format&fit=crop&w=800&q=80'
    ],
    availableSlots: [
      '06:00 AM - 08:00 AM',
      '08:00 AM - 10:00 AM',
      '03:00 PM - 05:00 PM',
      '05:00 PM - 07:00 PM',
      '07:00 PM - 09:00 PM',
      '09:00 PM - 11:00 PM'
    ],
    rating: 4.9
  },
  {
    name: 'TurfGamie Smash Court (Badminton)',
    location: 'Madhapur, Hyderabad',
    sport: 'Badminton',
    priceMorning: 600,
    priceEvening: 1000,
    description: 'Indoor wooden floor badminton courts with professional grip surfaces and international standard lighting.',
    images: [
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?auto=format&fit=crop&w=800&q=80'
    ],
    availableSlots: [
      '06:00 AM - 07:00 AM',
      '07:00 AM - 08:00 AM',
      '08:00 AM - 09:00 AM',
      '04:00 PM - 05:00 PM',
      '05:00 PM - 06:00 PM',
      '06:00 PM - 07:00 PM',
      '07:00 PM - 08:00 PM',
      '08:00 PM - 09:00 PM'
    ],
    rating: 4.6
  },
  {
    name: 'TurfGamie Clay Court (Tennis)',
    location: 'Jubilee Hills, Hyderabad',
    sport: 'Tennis',
    priceMorning: 800,
    priceEvening: 1200,
    description: 'Premium clay tennis courts with professional net tensioning and side-line seating. Ideal for singles or doubles.',
    images: [
      'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1622279457486-62dcc4a45e20?auto=format&fit=crop&w=800&q=80'
    ],
    availableSlots: [
      '06:00 AM - 07:00 AM',
      '07:00 AM - 08:00 AM',
      '08:00 AM - 09:00 AM',
      '04:00 PM - 05:00 PM',
      '05:00 PM - 06:00 PM',
      '06:00 PM - 07:00 PM',
      '07:00 PM - 08:00 PM',
      '08:00 PM - 09:00 PM'
    ],
    rating: 4.4
  }
];

const seedDB = async () => {
  let uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<db_password>')) {
    console.warn('\n⚠️ WARNING: MONGODB_URI is empty or placeholder. Swapping to local MongoDB: mongodb://localhost:27017/turfgamie');
    uri = 'mongodb://localhost:27017/turfgamie';
  }

  try {
    try {
      await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log('Connected to MongoDB for seeding...');
    } catch (err) {
      if (uri !== 'mongodb://localhost:27017/turfgamie') {
        console.warn(`\n⚠️ WARNING: Primary MongoDB connection failed (${err.message}). Swapping to local MongoDB: mongodb://localhost:27017/turfgamie`);
        uri = 'mongodb://localhost:27017/turfgamie';
        await mongoose.connect(uri, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
        });
        console.log('Connected to local MongoDB for seeding...');
      } else {
        throw err;
      }
    }

    // Seed Admin User if not exists
    let adminUser = await User.findOne({ email: 'admin@turfgamie.com' });
    if (!adminUser) {
      adminUser = await User.create({
        name: 'TurfGamie Admin',
        email: 'admin@turfgamie.com',
        password: 'adminpassword123',
        phone: '1234567890',
        role: 'admin',
        dob: '1985-01-01',
        gender: 'Male'
      });
      console.log(`Seeded Admin User: ${adminUser.email}`);
    }

    // Seed test normal user if not exists
    let testUser = await User.findOne({ email: 'johndoe@gmail.com' });
    if (!testUser) {
      testUser = await User.create({
        name: 'John Doe',
        email: 'johndoe@gmail.com',
        password: 'user123',
        phone: '9876543210',
        role: 'user',
        dob: '1995-05-15',
        gender: 'Male'
      });
      console.log(`Seeded Test User: ${testUser.email}`);
    }

    // Seed Turf Listings if none exist
    const turfCount = await Turf.countDocuments();
    if (turfCount === 0) {
      const seededTurfs = await Turf.insertMany(turfsData);
      console.log(`Seeded ${seededTurfs.length} Turf Listings.`);
    }

    console.log('Database Seeding Completed Successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDB();
