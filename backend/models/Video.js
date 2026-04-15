const mongoose = require('mongoose');
module.exports = mongoose.models.Video || require('./index').Video;