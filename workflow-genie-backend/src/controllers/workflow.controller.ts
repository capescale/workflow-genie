import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { WorkflowItem } from '../models/workflow.schema';
import { WorkflowStatus } from '../models/workflow.enums';

/**
 * Get all workflows
 * GET /workflows
 */
export const getAllWorkflows = async (req: Request, res: Response): Promise<void> => {
  try {
    // Ensure database connection
    if (mongoose.connection.readyState !== 1) {
      res.status(503).json({
        message: 'Database not connected',
      });
      return;
    }

    const { status, category, priority, clientId, page = '1', limit = '50' } = req.query;
    
    const query: any = {};
    
    if (status) {
      query.status = status;
    }
    if (category) {
      query.category = category;
    }
    if (priority) {
      query.priority = priority;
    }
    if (clientId) {
      query['client.clientId'] = clientId;
    }

    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const skip = (pageNum - 1) * limitNum;

    // Use find without lean() first to ensure discriminators work properly
    // Then convert to plain objects
    const workflows = await WorkflowItem.find(query)
      .sort({ receivedAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .exec();

    // Convert to plain objects for JSON response
    const workflowsData = workflows.map(w => w.toObject());

    const total = await WorkflowItem.countDocuments(query).exec();

    res.status(200).json({
      workflows: workflowsData,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('Error fetching workflows:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while fetching workflows',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Get workflow by ID
 * GET /workflows/:workflowId
 */
export const getWorkflowById = async (req: Request, res: Response): Promise<void> => {
  try {
    // Ensure database connection
    if (mongoose.connection.readyState !== 1) {
      res.status(503).json({
        message: 'Database not connected',
      });
      return;
    }

    const { workflowId } = req.params;

    const workflow = await WorkflowItem.findOne({ workflowId }).exec();

    if (!workflow) {
      res.status(404).json({
        message: `Workflow with ID ${workflowId} not found`,
      });
      return;
    }

    res.status(200).json({ workflow: workflow.toObject() });
  } catch (error) {
    console.error('Error fetching workflow:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while fetching workflow',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Create a new workflow
 * POST /workflows
 */
export const createWorkflow = async (req: Request, res: Response): Promise<void> => {
  try {
    // Ensure database connection
    if (mongoose.connection.readyState !== 1) {
      res.status(503).json({
        message: 'Database not connected',
      });
      return;
    }

    const workflowData = req.body;

    // Validate required fields
    if (!workflowData.workflowId || !workflowData.category || !workflowData.client) {
      res.status(400).json({
        message: 'Missing required fields: workflowId, category, and client are required',
      });
      return;
    }

    // Check if workflowId already exists
    const existingWorkflow = await WorkflowItem.findOne({ workflowId: workflowData.workflowId }).exec();
    if (existingWorkflow) {
      res.status(409).json({
        message: `Workflow with ID ${workflowData.workflowId} already exists`,
      });
      return;
    }

    // Set defaults
    const newWorkflow = new WorkflowItem({
      ...workflowData,
      receivedAt: workflowData.receivedAt || new Date(),
      status: workflowData.status || WorkflowStatus.RECEIVED,
      auditTrail: workflowData.auditTrail || [{
        timestamp: new Date(),
        action: 'Workflow created',
        performedBy: 'System',
        newStatus: WorkflowStatus.RECEIVED,
      }],
    });

    const savedWorkflow = await newWorkflow.save();

    res.status(201).json({
      message: 'Workflow created successfully',
      workflow: savedWorkflow.toObject(),
    });
  } catch (error) {
    console.error('Error creating workflow:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while creating workflow',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Update workflow
 * PUT /workflows/:workflowId
 */
export const updateWorkflow = async (req: Request, res: Response): Promise<void> => {
  try {
    // Ensure database connection
    if (mongoose.connection.readyState !== 1) {
      res.status(503).json({
        message: 'Database not connected',
      });
      return;
    }

    const { workflowId } = req.params;
    const updateData = req.body;

    // Don't allow updating workflowId
    delete updateData.workflowId;
    delete updateData._id;
    delete updateData.__v;

    // Add audit trail entry if status is being updated
    if (updateData.status) {
      const existingWorkflow = await WorkflowItem.findOne({ workflowId }).exec();
      if (existingWorkflow && existingWorkflow.status !== updateData.status) {
        updateData.auditTrail = [
          ...(existingWorkflow.auditTrail || []),
          {
            timestamp: new Date(),
            action: 'Status updated',
            performedBy: req.body.updatedBy || 'System',
            previousStatus: existingWorkflow.status,
            newStatus: updateData.status,
            notes: updateData.statusChangeNotes,
          },
        ];
        delete updateData.statusChangeNotes;
      }
    }

    const workflow = await WorkflowItem.findOneAndUpdate(
      { workflowId },
      { ...updateData, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).exec();

    if (!workflow) {
      res.status(404).json({
        message: `Workflow with ID ${workflowId} not found`,
      });
      return;
    }

    res.status(200).json({
      message: 'Workflow updated successfully',
      workflow: workflow.toObject(),
    });
  } catch (error) {
    console.error('Error updating workflow:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while updating workflow',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * Delete workflow
 * DELETE /workflows/:workflowId
 */
export const deleteWorkflow = async (req: Request, res: Response): Promise<void> => {
  try {
    // Ensure database connection
    if (mongoose.connection.readyState !== 1) {
      res.status(503).json({
        message: 'Database not connected',
      });
      return;
    }

    const { workflowId } = req.params;

    const workflow = await WorkflowItem.findOneAndDelete({ workflowId }).exec();

    if (!workflow) {
      res.status(404).json({
        message: `Workflow with ID ${workflowId} not found`,
      });
      return;
    }

    res.status(200).json({
      message: 'Workflow deleted successfully',
      workflow: workflow.toObject(),
    });
  } catch (error) {
    console.error('Error deleting workflow:', error);
    console.error('Error details:', error instanceof Error ? error.stack : error);
    res.status(500).json({
      message: 'Internal server error while deleting workflow',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

