import mongoose, { Schema, Document } from 'mongoose';

export interface ITrade extends Document {
  tradeId: string;
  instrument: string;
  quantity: number;
  price: number;
  proceeds: number;
  side: 'BUY' | 'SELL';
  tradeDate: Date;
  settlementDate: Date;
  currency: string;
  counterparty: string;
  portfolio: string;
  acquirer: string;
  trader: string;
  status: 'SIMULATED' | 'FO-CONFIRMED' | 'BO-CONFIRMED' | 'BO-BO-CONFIRMED' | 'VOID';
  createdAt?: Date;
  updatedAt?: Date;
}

const TradeSchema: Schema = new Schema(
  {
    tradeId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    instrument: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    proceeds: {
      type: Number,
      required: true,
    },
    side: {
      type: String,
      enum: ['BUY', 'SELL'],
      required: true,
    },
    tradeDate: {
      type: Date,
      required: true,
    },
    settlementDate: {
      type: Date,
      required: true,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    counterparty: {
      type: String,
      default: '',
    },
    portfolio: {
      type: String,
      default: '',
    },
    acquirer: {
      type: String,
      default: '',
    },
    trader: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['SIMULATED', 'FO-CONFIRMED', 'BO-CONFIRMED', 'BO-BO-CONFIRMED', 'VOID'],
      default: 'SIMULATED',
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

export const Trade = mongoose.model<ITrade>('Trade', TradeSchema);

