import { Router } from 'express';
import {
  getAllTrades,
  getTradeById,
  createTrade,
  updateTrade,
  updateTradeStatus,
  deleteTrade,
} from '../controllers/trade.controller';

const router = Router();

// GET all trades
router.get('/', getAllTrades);

// GET trade by ID
router.get('/:tradeId', getTradeById);

// POST create trade
router.post('/', createTrade);

// PUT update trade status (more specific route first)
router.put('/:tradeId/status', updateTradeStatus);

// PUT update trade
router.put('/:tradeId', updateTrade);

// DELETE trade
router.delete('/:tradeId', deleteTrade);

export default router;

