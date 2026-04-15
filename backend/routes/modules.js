const express = require('express');
const router = express.Router();
const Module = require('../models/Module');
const Course = require('../models/Course');
const Video = require('../models/Video');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/course/:courseId', async (req, res) => {
  try {
    const modules = await Module.find({ course: req.params.courseId }).populate('videos').sort({ order: 1 });
    res.json(modules);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const module = await Module.create(req.body);
    await Course.findByIdAndUpdate(req.body.course, { $push: { modules: module._id } });
    res.status(201).json(module);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const module = await Module.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(module);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const module = await Module.findById(req.params.id);
    if (!module) return res.status(404).json({ message: 'Module not found' });
    await module.deleteOne();
    res.json({ message: 'Module deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;