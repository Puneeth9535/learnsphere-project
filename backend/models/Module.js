const mongoose = require('mongoose');
module.exports = mongoose.models.Module || require('./index').Module;