const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  architecture: { type: Object }, // Store the generated JSON from Anthropic
  status: { type: String, enum: ['Draft', 'Generating', 'Complete', 'Failed'], default: 'Draft' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', ProjectSchema);
