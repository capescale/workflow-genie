import { Router } from 'express';
import { bookSimulatedTrade, updateTradeStatus } from '../controllers/trade-booking.controller';

const router = Router();

// POST endpoint to book a simulated trade
router.post('/book-simulated-trade', bookSimulatedTrade);

// POST endpoint to update trade status
router.post('/update-trade-status', updateTradeStatus);

export default router;
