import { Router } from 'express';
import {
  getAllWorkflows,
  getWorkflowById,
  createWorkflow,
  updateWorkflow,
  deleteWorkflow,
} from '../controllers/workflow.controller';

const router = Router();

// GET all workflows
router.get('/', getAllWorkflows);

// GET workflow by ID
router.get('/:workflowId', getWorkflowById);

// POST create workflow
router.post('/', createWorkflow);

// PUT update workflow
router.put('/:workflowId', updateWorkflow);

// DELETE workflow
router.delete('/:workflowId', deleteWorkflow);

export default router;

