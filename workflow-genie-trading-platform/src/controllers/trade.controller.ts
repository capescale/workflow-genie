import { Request, Response } from 'express';
import { TradeModel } from '../models/trade.sqlite';

/**
 * Get all trades
 * GET /trades
 */
export const getAllTrades = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, instrument, side, counterparty, page = '1', limit = '50' } = req.query;
    
    const query: any = {};
    
    if (status) {
      query.status = status;
    }
    if (instrument) {
      query.instrument = instrument;
    }
    if (side) {
      query.side = side;
    }
    if (counterparty) {
      query.counterparty = counterparty;
    }

    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const skip = (pageNum - 1) * limitNum;

    const trades = await TradeModel.findAll(query, limitNum, skip);
    const total = await TradeModel.count(query);

    res.status(200).json({
      trades,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('Error fetching trades:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while fetching trades',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Get trade by ID
 * GET /trades/:tradeId
 */
export const getTradeById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { tradeId } = req.params;

    const trade = await TradeModel.findById(tradeId);

    if (!trade) {
      res.status(404).json({
        message: `Trade with ID ${tradeId} not found`,
      });
      return;
    }

    res.status(200).json({ trade });
  } catch (error) {
    console.error('Error fetching trade:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while fetching trade',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Create a new trade
 * POST /trades
 */
export const createTrade = async (req: Request, res: Response): Promise<void> => {
  try {
    const tradeData = req.body;

    // Validate required fields
    if (!tradeData.instrument || !tradeData.quantity || !tradeData.price || !tradeData.side) {
      res.status(400).json({
        message: 'Missing required fields: instrument, quantity, price, and side are required',
      });
      return;
    }

    // Generate tradeId if not provided
    if (!tradeData.tradeId) {
      tradeData.tradeId = Math.floor(10000000 + Math.random() * 90000000).toString();
    }

    // Check if tradeId already exists
    const existingTrade = await TradeModel.findById(tradeData.tradeId);
    if (existingTrade) {
      res.status(409).json({
        message: `Trade with ID ${tradeData.tradeId} already exists`,
      });
      return;
    }

    // Calculate proceeds if not provided
    if (!tradeData.proceeds) {
      tradeData.proceeds = tradeData.quantity * tradeData.price;
    }

    // Set defaults
    const newTrade = await TradeModel.create({
      tradeId: tradeData.tradeId,
      instrument: tradeData.instrument,
      quantity: tradeData.quantity,
      price: tradeData.price,
      proceeds: tradeData.proceeds,
      side: tradeData.side,
      tradeDate: tradeData.tradeDate ? new Date(tradeData.tradeDate).toISOString() : new Date().toISOString(),
      settlementDate: tradeData.settlementDate ? new Date(tradeData.settlementDate).toISOString() : new Date().toISOString(),
      currency: tradeData.currency || 'USD',
      counterparty: tradeData.counterparty || '',
      portfolio: tradeData.portfolio || '',
      acquirer: tradeData.acquirer || '',
      trader: tradeData.trader || '',
      status: tradeData.status || 'SIMULATED',
    });

    res.status(201).json({
      message: 'Trade created successfully',
      trade: newTrade,
    });
  } catch (error) {
    console.error('Error creating trade:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while creating trade',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Update trade
 * PUT /trades/:tradeId
 */
export const updateTrade = async (req: Request, res: Response): Promise<void> => {
  try {
    const { tradeId } = req.params;
    const updateData = req.body;

    // Don't allow updating tradeId
    delete updateData.tradeId;
    delete updateData._id;
    delete updateData.__v;
    delete updateData.id;

    // Recalculate proceeds if quantity or price is updated
    if (updateData.quantity || updateData.price) {
      const existingTrade = await TradeModel.findById(tradeId);
      if (existingTrade) {
        const newQuantity = updateData.quantity || existingTrade.quantity;
        const newPrice = updateData.price || existingTrade.price;
        updateData.proceeds = newQuantity * newPrice;
      }
    }

    // Convert dates to ISO strings if provided
    if (updateData.tradeDate) {
      updateData.tradeDate = new Date(updateData.tradeDate).toISOString();
    }
    if (updateData.settlementDate) {
      updateData.settlementDate = new Date(updateData.settlementDate).toISOString();
    }

    const trade = await TradeModel.update(tradeId, updateData);

    if (!trade) {
      res.status(404).json({
        message: `Trade with ID ${tradeId} not found`,
      });
      return;
    }

    res.status(200).json({
      message: 'Trade updated successfully',
      trade,
    });
  } catch (error) {
    console.error('Error updating trade:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while updating trade',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Update trade status
 * PUT /trades/:tradeId/status
 */
export const updateTradeStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { tradeId } = req.params;
    const { status } = req.body;

    // Validate required fields
    if (!status) {
      res.status(400).json({
        message: 'Missing required field: status is required',
      });
      return;
    }

    // Validate status value
    const validStatuses = ['SIMULATED', 'FO-CONFIRMED', 'BO-CONFIRMED', 'BO-BO-CONFIRMED', 'VOID'];
    if (!validStatuses.includes(status)) {
      res.status(400).json({
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
      });
      return;
    }

    const trade = await TradeModel.updateStatus(tradeId, status);

    if (!trade) {
      res.status(404).json({
        message: `Trade with ID ${tradeId} not found`,
      });
      return;
    }

    res.status(200).json({
      message: 'Trade status updated successfully',
      trade,
    });
  } catch (error) {
    console.error('Error updating trade status:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while updating trade status',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Delete trade
 * DELETE /trades/:tradeId
 */
export const deleteTrade = async (req: Request, res: Response): Promise<void> => {
  try {
    const { tradeId } = req.params;

    const deleted = await TradeModel.delete(tradeId);

    if (!deleted) {
      res.status(404).json({
        message: `Trade with ID ${tradeId} not found`,
      });
      return;
    }

    res.status(200).json({
      message: 'Trade deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting trade:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while deleting trade',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
