import 'dotenv/config';
import { initStore, seedStore } from './config/store.js';
import { connectDB } from './config/db.js';
await initStore(); await connectDB(); await seedStore(); console.log('CareerClarity data seeded successfully.'); process.exit(0);
