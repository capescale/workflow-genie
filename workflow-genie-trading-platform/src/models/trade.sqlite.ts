import {
  getTrades,
  countTrades,
  findTradeById,
  createTrade,
  updateTrade,
  deleteTrade,
  deleteAllTrades,
  TradeRecord,
} from '../config/database';

export type TradeRow = TradeRecord;

export class TradeModel {
  static async findAll(query: any = {}, limit: number = 50, offset: number = 0): Promise<TradeRow[]> {
    return getTrades(query, limit, offset);
  }

  static async count(query: any = {}): Promise<number> {
    return countTrades(query);
  }

  static async findById(tradeId: string): Promise<TradeRow | undefined> {
    return findTradeById(tradeId);
  }

  static async create(trade: Omit<TradeRow, 'id' | 'createdAt' | 'updatedAt'>): Promise<TradeRow> {
    return createTrade(trade);
  }

  static async update(tradeId: string, updates: Partial<TradeRow>): Promise<TradeRow | undefined> {
    return updateTrade(tradeId, updates);
  }

  static async updateStatus(tradeId: string, status: TradeRow['status']): Promise<TradeRow | undefined> {
    return updateTrade(tradeId, { status });
  }

  static async delete(tradeId: string): Promise<boolean> {
    return deleteTrade(tradeId);
  }

  static async deleteAll(): Promise<void> {
    deleteAllTrades();
  }
}
