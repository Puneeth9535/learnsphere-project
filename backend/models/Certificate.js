const mongoose = require('mongoose');
module.exports = mongoose.models.Certificate || require('./index').Certificate;