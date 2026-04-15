const mongoose = require('mongoose');
module.exports = mongoose.models.Enrollment || require('./index').Enrollment;