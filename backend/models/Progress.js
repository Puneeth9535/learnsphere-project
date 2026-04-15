const mongoose = require('mongoose');
module.exports = mongoose.models.Progress || require('./index').Progress;