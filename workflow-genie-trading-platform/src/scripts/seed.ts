import { initializeDatabase, closeDatabase } from '../config/database';
import { TradeModel } from '../models/trade.sqlite';

const seedTrades = async (): Promise<void> => {
  try {
    // Initialize database
    await initializeDatabase();

    // Clear existing trades
    await TradeModel.deleteAll();
    console.log('🗑️  Cleared existing trades');

    // Client names and abbreviations
    const clients = [
      { name: 'Goldman Sachs Asset Management', abbrev: 'GSAM' },
      { name: 'BlackRock Institutional', abbrev: 'BR' },
      { name: 'Vanguard Group', abbrev: 'VG' },
      { name: 'HSBC Global Asset Management', abbrev: 'HSBC' },
      { name: 'Nomura Securities', abbrev: 'NS' },
    ];

    const instruments = ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'AMZN', 'META', 'NVDA', 'JPM', 'BAC', 'WMT'];
    const counterparties = ['Goldman Sachs', 'Morgan Stanley', 'JPMorgan', 'Citigroup', 'Bank of America', 'Deutsche Bank', 'Barclays', 'UBS'];
    const traders = ['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Williams', 'Charlie Brown', 'Diana Prince', 'Edward Norton', 'Fiona Apple'];
    const statuses: Array<'SIMULATED' | 'FO-CONFIRMED' | 'BO-CONFIRMED' | 'BO-BO-CONFIRMED' | 'VOID'> = ['SIMULATED', 'FO-CONFIRMED', 'BO-CONFIRMED', 'BO-BO-CONFIRMED'];

    const trades: any[] = [];
    const now = new Date();

    // Generate 30 trades
    for (let i = 0; i < 30; i++) {
      const client = clients[i % clients.length];
      const portfolioNum = String(Math.floor(i / clients.length) + 1).padStart(2, '0');
      const portfolio = `PB_${client.abbrev}_portfolio_${portfolioNum}`;
      
      const tradeId = Math.floor(10000000 + Math.random() * 90000000).toString();
      const instrument = instruments[i % instruments.length];
      const quantity = [100, 250, 500, 750, 1000, 150, 300, 600][i % 8];
      const price = [150.25, 380.50, 142.75, 245.80, 185.30, 320.15, 95.40, 45.60][i % 8];
      const proceeds = quantity * price;
      const side = i % 2 === 0 ? 'BUY' : 'SELL';
      const tradeDate = new Date(now.getTime() - (i * 24 * 60 * 60 * 1000));
      const settlementDate = new Date(tradeDate.getTime() + (2 * 24 * 60 * 60 * 1000));
      const counterparty = counterparties[i % counterparties.length];
      const trader = traders[i % traders.length];
      const status = statuses[i % statuses.length];

      const trade = await TradeModel.create({
        tradeId,
        instrument,
        quantity,
        price,
        proceeds,
        side,
        tradeDate: tradeDate.toISOString(),
        settlementDate: settlementDate.toISOString(),
        currency: 'USD',
        counterparty,
        portfolio,
        acquirer: `${client.name} Trading`,
        trader,
        status,
      });

      trades.push(trade);
    }

    console.log(`✅ Seeded ${trades.length} trades successfully`);
    console.log('\n   Client distribution:');
    clients.forEach(client => {
      const count = trades.filter(t => t.portfolio.startsWith(`PB_${client.abbrev}`)).length;
      console.log(`   - ${client.name}: ${count} trades`);
    });

    // Close connection
    closeDatabase();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    closeDatabase();
    process.exit(1);
  }
};

// Run seed function
seedTrades();

