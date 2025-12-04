const express = require('express');
const router = express.Router();
const { Sequelize } = require('sequelize');
const { body, validationResult } = require('express-validator');
const { isAuthenticated, isAdmin, isOwnerOrAdmin } = require('../middleware/auth');

module.exports = (Deployment, User) => {

  // Get all deployments (authenticated users only)
  // Admins see all, users see only their own
  router.get('/deployments', isAuthenticated, async (req, res) => {
    try {
      const whereClause = req.user.role === 'admin' 
        ? {} // Admins see all deployments
        : { userId: req.user.githubId }; // Users see only their deployments

      const deployments = await Deployment.findAll({
        where: whereClause,
        include: User ? [{
          model: User,
          as: 'user',
          attributes: ['id', 'username', 'role']
        }] : [],
        order: [['deployedAt', 'DESC']]
      });

      res.json(deployments);
    } catch (error) {
      console.error('Error fetching deployments:', error);
      res.status(500).json({ error: 'Failed to fetch deployments' });
    }
  });

  // Get single deployment by ID
  router.get('/deployments/:id', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const deployment = await Deployment.findByPk(id, {
        include: User ? [{
          model: User,
          as: 'user',
          attributes: ['id', 'username', 'role']
        }] : []
      });

      if (!deployment) {
        return res.status(404).json({ error: 'Deployment not found' });
      }

      // Check authorization: owner or admin
      if (deployment.userId !== req.user.githubId && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
      }

      res.json(deployment);
    } catch (error) {
      console.error('Error fetching deployment:', error);
      res.status(500).json({ error: 'Failed to fetch deployment' });
    }
  });

  // Update deployment (owner or admin only)
  router.put('/deployments/:id', [
    isAuthenticated,
    body('status').optional().isIn(['success', 'failure', 'processing']),
    body('aiFeedback').optional().isString().trim().escape(),
    body('moodRating').optional().isString().trim().escape()
  ], async (req, res) => {
    try {
      // Validate input
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const { status, aiFeedback, moodRating } = req.body;

      const deployment = await Deployment.findByPk(id);
      if (!deployment) {
        return res.status(404).json({ error: 'Deployment not found' });
      }

      // Check authorization: owner or admin
      if (deployment.userId !== req.user.githubId && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
      }

      await deployment.update({ status, aiFeedback, moodRating });
      res.json(deployment);
    } catch (error) {
      console.error('Error updating deployment:', error);
      res.status(500).json({ error: 'Failed to update deployment' });
    }
  });

  // Delete deployment (owner or admin only)
  router.delete('/deployments/:id', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;

      const deployment = await Deployment.findByPk(id);
      if (!deployment) {
        return res.status(404).json({ error: 'Deployment not found' });
      }

      // Check authorization: owner or admin
      if (deployment.userId !== req.user.githubId && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
      }

      await deployment.destroy();
      res.json({ message: 'Deployment deleted successfully' });
    } catch (error) {
      console.error('Error deleting deployment:', error);
      res.status(500).json({ error: 'Failed to delete deployment' });
    }
  });

  // Admin-only: Delete any deployment
  router.delete('/admin/deployments/:id', isAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const deployment = await Deployment.findByPk(id);
      
      if (!deployment) {
        return res.status(404).json({ error: 'Deployment not found' });
      }

      await deployment.destroy();
      res.json({ message: 'Deployment deleted by admin' });
    } catch (error) {
      console.error('Error deleting deployment (admin):', error);
      res.status(500).json({ error: 'Failed to delete deployment' });
    }
  });

  // Admin-only: Get deployment statistics
  router.get('/admin/stats', isAdmin, async (req, res) => {
    try {
      const totalDeployments = await Deployment.count();
      const successfulDeployments = await Deployment.count({ where: { status: 'success' } });
      const failedDeployments = await Deployment.count({ where: { status: 'failure' } });
      const processingDeployments = await Deployment.count({ where: { status: 'processing' } });

      res.json({
        total: totalDeployments,
        successful: successfulDeployments,
        failed: failedDeployments,
        processing: processingDeployments,
        successRate: totalDeployments > 0 ? (successfulDeployments / totalDeployments * 100).toFixed(2) : 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      res.status(500).json({ error: 'Failed to fetch statistics' });
    }
  });

  return router;
};