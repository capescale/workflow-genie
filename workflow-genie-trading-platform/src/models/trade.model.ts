export interface Trade {
  id: string;
  tradeId?: string;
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

// Dummy/mock data for testing
export const dummyTrades: Trade[] = [
  {
    id: '1',
    tradeId: '12345678',
    instrument: 'AAPL',
    quantity: 100,
    price: 150.25,
    proceeds: 15025.00,
    side: 'BUY',
    tradeDate: new Date('2024-12-14'),
    settlementDate: new Date('2024-12-16'),
    currency: 'USD',
    counterparty: 'Goldman Sachs',
    portfolio: 'Equity Growth Fund',
    acquirer: 'Acme Trading Corp',
    trader: 'John Doe',
    status: 'FO-CONFIRMED',
    createdAt: new Date('2024-12-14T10:00:00'),
    updatedAt: new Date('2024-12-14T10:00:00'),
  },
  {
    id: '2',
    tradeId: '87654321',
    instrument: 'MSFT',
    quantity: 50,
    price: 380.50,
    proceeds: 19025.00,
    side: 'SELL',
    tradeDate: new Date('2024-12-14'),
    settlementDate: new Date('2024-12-16'),
    currency: 'USD',
    counterparty: 'Morgan Stanley',
    portfolio: 'Tech Sector Portfolio',
    acquirer: 'Global Investments LLC',
    trader: 'Jane Smith',
    status: 'SIMULATED',
    createdAt: new Date('2024-12-14T11:00:00'),
    updatedAt: new Date('2024-12-14T11:00:00'),
  },
  {
    id: '3',
    tradeId: '45678901',
    instrument: 'GOOGL',
    quantity: 75,
    price: 142.75,
    proceeds: 10706.25,
    side: 'BUY',
    tradeDate: new Date('2024-12-13'),
    settlementDate: new Date('2024-12-15'),
    currency: 'USD',
    counterparty: 'JPMorgan',
    portfolio: 'Blue Chip Holdings',
    acquirer: 'Premier Capital Management',
    trader: 'Bob Johnson',
    status: 'BO-BO-CONFIRMED',
    createdAt: new Date('2024-12-13T09:30:00'),
    updatedAt: new Date('2024-12-15T16:00:00'),
  },
];

