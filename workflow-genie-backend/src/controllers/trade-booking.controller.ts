import { Request, Response } from 'express';
import { Trade } from '../models/trade.schema';

/**
 * Book a simulated trade
 * POST /book-simulated-trade
 */
export const bookSimulatedTrade = async (req: Request, res: Response): Promise<void> => {
  try {
    const tradeData = req.body;

    // Validate required fields
    if (!tradeData.instrument || !tradeData.quantity || !tradeData.price || !tradeData.side) {
      res.status(400).json({ 
        message: 'Missing required fields: instrument, quantity, price, and side are required' 
      });
      return;
    }

    // Generate random 8-digit tradeId
    let tradeId = Math.floor(10000000 + Math.random() * 90000000).toString();

    // Check if tradeId already exists (very unlikely but good practice)
    let existingTrade = await Trade.findOne({ tradeId });
    while (existingTrade) {
      // Regenerate if collision occurs
      tradeId = Math.floor(10000000 + Math.random() * 90000000).toString();
      existingTrade = await Trade.findOne({ tradeId });
    }

    // Calculate proceeds if not provided
    const proceeds = tradeData.proceeds || (tradeData.quantity * tradeData.price);

    // Create new trade with SIMULATED status
    const newTrade = new Trade({
      tradeId,
      instrument: tradeData.instrument,
      quantity: tradeData.quantity,
      price: tradeData.price,
      proceeds,
      side: tradeData.side,
      tradeDate: tradeData.tradeDate ? new Date(tradeData.tradeDate) : new Date(),
      settlementDate: tradeData.settlementDate ? new Date(tradeData.settlementDate) : new Date(),
      currency: tradeData.currency || 'USD',
      counterparty: tradeData.counterparty || '',
      portfolio: tradeData.portfolio || '',
      acquirer: tradeData.acquirer || '',
      trader: tradeData.trader || '',
      status: 'SIMULATED',
    });

    // Save trade to database
    const savedTrade = await newTrade.save();

    res.status(201).json({
      message: 'Simulated trade booked successfully',
      trade: savedTrade,
    });
  } catch (error) {
    console.error('Error booking simulated trade:', error);
    res.status(500).json({ 
      message: 'Internal server error while booking trade',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * Update trade status
 * POST /update-trade-status
 */
export const updateTradeStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { tradeId, status } = req.body;

    // Validate required fields
    if (!tradeId || !status) {
      res.status(400).json({ 
        message: 'Missing required fields: tradeId and status are required' 
      });
      return;
    }

    // Validate status value
    const validStatuses: string[] = ['SIMULATED', 'FO-CONFIRMED', 'BO-CONFIRMED', 'BO-BO-CONFIRMED', 'VOID'];
    if (!validStatuses.includes(status)) {
      res.status(400).json({ 
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` 
      });
      return;
    }

    // Find and update trade by tradeId
    const trade = await Trade.findOneAndUpdate(
      { tradeId: tradeId.toString() },
      { status, updatedAt: new Date() },
      { new: true } // Return updated document
    );

    if (!trade) {
      res.status(404).json({ 
        message: `Trade with tradeId ${tradeId} not found` 
      });
      return;
    }

    res.status(200).json({
      message: 'Trade status updated successfully',
      trade,
    });
  } catch (error) {
    console.error('Error updating trade status:', error);
    res.status(500).json({ 
      message: 'Internal server error while updating trade status',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};
