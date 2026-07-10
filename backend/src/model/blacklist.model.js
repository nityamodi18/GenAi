const mongoose = require('mongoose');
const { applyTimestamps } = require('./user.model');
const blacklistSchema = new mongoose.Schema({
  token:{
    type:String,
    required:true,

  }
}, { timestamps: true });
const blacklistModel = mongoose.model('Blacklist',blacklistSchema);
module.exports = blacklistModel;