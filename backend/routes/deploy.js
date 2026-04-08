const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { createS3Bucket } = require('../services/aws');

// @route   POST /api/deploy/:id
// @desc    Deploy the project (Provision AWS infrastructure for the project)
// @access  Public
router.post('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Sanitize Project name to create a valid bucket name
    const bucketName = `deploy-${project.name.toLowerCase().replace(/[^a-z0-9-]/g, '-')}-${Date.now()}`;
    
    // Call AWS SDK to provision infra (e.g. S3 for frontend hosting)
    const location = await createS3Bucket(bucketName);

    // In a full system, you would also upload compiled code to S3 and spin up an EC2 or Lambda for the backend.
    
    res.json({
      message: 'Deployment initialized!',
      bucketUrl: `https://${bucketName}.s3.amazonaws.com`,
      project: project.name
    });
  } catch (error) {
    console.error('API Deployment Error:', error);
    res.status(500).json({ error: 'Failed to deploy to AWS. Check credentials.' });
  }
});

module.exports = router;
