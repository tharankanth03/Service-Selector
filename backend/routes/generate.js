const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { generateArchitecture } = require('../services/anthropic');

// @route   POST /api/generate
// @desc    Generate a new web app architecture based on prompt
// @access  Public (for MVP)
router.post('/', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // Generate architecture using Anthropic Claude
    const architectureData = await generateArchitecture(prompt);

    // Save project metadata to Database
    const newProject = new Project({
      name: architectureData.name || 'Generated Project',
      description: prompt,
      architecture: architectureData,
      status: 'Complete'
    });

    const savedProject = await newProject.save();

    res.json({
      message: 'Project generated successfully!',
      project: savedProject
    });
  } catch (error) {
    console.error('API Generation Error:', error);
    res.status(500).json({ error: 'Server error during generation.' });
  }
});

// @route   GET /api/generate/projects
// @desc    Get all generated projects
// @access  Public
router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

module.exports = router;
