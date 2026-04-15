const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress');
const { protect } = require('../middleware/auth');

router.get('/my', protect, async (req, res) => {
  try {
    const list = await Progress.find({ student: req.user._id }).populate('course', 'title thumbnail');
    res.json(list);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:courseId', protect, async (req, res) => {
  try {
    const p = await Progress.findOne({ student: req.user._id, course: req.params.courseId });
    res.json(p || { progressPercentage: 0, completedVideos: [], isCompleted: false });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/complete', protect, async (req, res) => {
  try {
    const { courseId, videoId } = req.body;
    let p = await Progress.findOne({ student: req.user._id, course: courseId });
    if (!p) p = await Progress.create({ student: req.user._id, course: courseId });
    if (!p.completedVideos.includes(videoId)) p.completedVideos.push(videoId);
    await p.save();
    res.json(p);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;