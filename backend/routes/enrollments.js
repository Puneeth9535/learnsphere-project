const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');
const Progress = require('../models/Progress');
const { protect } = require('../middleware/auth');

// Enroll in free course
router.post('/enroll', protect, async (req, res) => {
  try {
    const { courseId } = req.body;
    const existing = await Enrollment.findOne({ userId: req.user._id, courseId });
    if (existing) return res.status(400).json({ message: 'Already enrolled' });
    const enrollment = await Enrollment.create({ userId: req.user._id, courseId, paymentStatus: 'free' });
    await User.findByIdAndUpdate(req.user._id, { $addToSet: { enrolledCourses: courseId } });
    await Course.findByIdAndUpdate(courseId, { $inc: { totalStudents: 1 } });
    await Progress.create({ userId: req.user._id, courseId, completedVideos: [], completedModules: [], progressPercent: 0 });
    res.status(201).json({ message: 'Enrolled successfully', enrollment });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get my enrollments
router.get('/my', protect, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ userId: req.user._id })
      .populate({ path: 'courseId', populate: { path: 'modules', populate: { path: 'videos' } } });
    res.json(enrollments);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Check enrollment
router.get('/check/:courseId', protect, async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({ userId: req.user._id, courseId: req.params.courseId });
    res.json({ isEnrolled: !!enrollment, enrollment });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Admin: all enrollments
router.get('/all', protect, async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate('userId', 'name email').populate('courseId', 'title');
    res.json(enrollments);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
