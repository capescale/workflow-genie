import fs from 'fs';
import path from 'path';

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '../../data/trades.json');
const DB_DIR = path.dirname(DB_PATH);

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

export interface TradeData {
  trades: TradeRecord[];
}

export interface TradeRecord {
  id: number;
  tradeId: string;
  instrument: string;
  quantity: number;
  price: number;
  proceeds: number;
  side: 'BUY' | 'SELL';
  tradeDate: string;
  settlementDate: string;
  currency: string;
  counterparty: string;
  portfolio: string;
  acquirer: string;
  trader: string;
  status: 'SIMULATED' | 'FO-CONFIRMED' | 'BO-CONFIRMED' | 'BO-BO-CONFIRMED' | 'VOID';
  createdAt: string;
  updatedAt: string;
}

let data: TradeData = { trades: [] };
let nextId = 1;

// Load database from file
export const loadDatabase = (): void => {
  try {
    if (fs.existsSync(DB_PATH)) {
      const fileData = fs.readFileSync(DB_PATH, 'utf-8');
      data = JSON.parse(fileData);
      // Find the highest ID to set nextId
      if (data.trades.length > 0) {
        nextId = Math.max(...data.trades.map(t => t.id || 0)) + 1;
      }
      console.log(`✅ Database loaded: ${data.trades.length} trades`);
    } else {
      data = { trades: [] };
      nextId = 1;
      console.log('✅ New database created');
    }
  } catch (error) {
    console.error('Error loading database:', error);
    data = { trades: [] };
    nextId = 1;
  }
};

// Save database to file
export const saveDatabase = (): void => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error saving database:', error);
  }
};

// Initialize database
export const initializeDatabase = (): void => {
  loadDatabase();
  console.log('✅ Database initialized');
};

// Get next ID
export const getNextId = (): number => {
  return nextId++;
};

// Get all trades
export const getAllTrades = (): TradeRecord[] => {
  return [...data.trades];
};

// Get trades with filtering
export const getTrades = (query: any = {}, limit: number = 50, offset: number = 0): TradeRecord[] => {
  let filtered = [...data.trades];

  if (query.status) {
    filtered = filtered.filter(t => t.status === query.status);
  }
  if (query.instrument) {
    filtered = filtered.filter(t => t.instrument === query.instrument);
  }
  if (query.side) {
    filtered = filtered.filter(t => t.side === query.side);
  }
  if (query.counterparty) {
    filtered = filtered.filter(t => t.counterparty === query.counterparty);
  }

  // Sort by tradeDate descending
  filtered.sort((a, b) => new Date(b.tradeDate).getTime() - new Date(a.tradeDate).getTime());

  return filtered.slice(offset, offset + limit);
};

// Count trades
export const countTrades = (query: any = {}): number => {
  let filtered = [...data.trades];

  if (query.status) {
    filtered = filtered.filter(t => t.status === query.status);
  }
  if (query.instrument) {
    filtered = filtered.filter(t => t.instrument === query.instrument);
  }
  if (query.side) {
    filtered = filtered.filter(t => t.side === query.side);
  }
  if (query.counterparty) {
    filtered = filtered.filter(t => t.counterparty === query.counterparty);
  }

  return filtered.length;
};

// Find trade by tradeId
export const findTradeById = (tradeId: string): TradeRecord | undefined => {
  return data.trades.find(t => t.tradeId === tradeId);
};

// Create trade
export const createTrade = (trade: Omit<TradeRecord, 'id' | 'createdAt' | 'updatedAt'>): TradeRecord => {
  const now = new Date().toISOString();
  const newTrade: TradeRecord = {
    id: getNextId(),
    ...trade,
    createdAt: now,
    updatedAt: now,
  };
  data.trades.push(newTrade);
  saveDatabase();
  return newTrade;
};

// Update trade
export const updateTrade = (tradeId: string, updates: Partial<TradeRecord>): TradeRecord | undefined => {
  const index = data.trades.findIndex(t => t.tradeId === tradeId);
  if (index === -1) {
    return undefined;
  }

  const now = new Date().toISOString();
  data.trades[index] = {
    ...data.trades[index],
    ...updates,
    id: data.trades[index].id, // Preserve ID
    tradeId: data.trades[index].tradeId, // Preserve tradeId
    createdAt: data.trades[index].createdAt, // Preserve createdAt
    updatedAt: now,
  };
  saveDatabase();
  return data.trades[index];
};

// Delete trade
export const deleteTrade = (tradeId: string): boolean => {
  const index = data.trades.findIndex(t => t.tradeId === tradeId);
  if (index === -1) {
    return false;
  }
  data.trades.splice(index, 1);
  saveDatabase();
  return true;
};

// Delete all trades
export const deleteAllTrades = (): void => {
  data.trades = [];
  nextId = 1;
  saveDatabase();
};

export const closeDatabase = (): void => {
  saveDatabase();
  console.log('✅ Database closed');
};
