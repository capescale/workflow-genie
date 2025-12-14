import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Trade } from '../models/trade.schema';
import { dummyTrades } from '../models/trade.model';
import { connectDatabase } from '../config/database';

// Load environment variables
dotenv.config();

const seedDatabase = async (): Promise<void> => {
  try {
    // Connect to database
    await connectDatabase();

    // Clear existing trades
    await Trade.deleteMany({});
    console.log('🗑️  Cleared existing trades');

    // Convert dummy trades to match schema (remove id field, ensure tradeId exists)
    const tradesToSeed = dummyTrades.map((trade) => ({
      tradeId: trade.tradeId || Math.floor(10000000 + Math.random() * 90000000).toString(),
      instrument: trade.instrument,
      quantity: trade.quantity,
      price: trade.price,
      proceeds: trade.proceeds,
      side: trade.side,
      tradeDate: trade.tradeDate,
      settlementDate: trade.settlementDate,
      currency: trade.currency,
      counterparty: trade.counterparty,
      portfolio: trade.portfolio,
      acquirer: trade.acquirer,
      trader: trade.trader,
      status: trade.status,
    }));

    // Insert trades
    const insertedTrades = await Trade.insertMany(tradesToSeed);
    console.log(`✅ Seeded ${insertedTrades.length} trades successfully`);

    // Close connection
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

// Run seed function
seedDatabase();

