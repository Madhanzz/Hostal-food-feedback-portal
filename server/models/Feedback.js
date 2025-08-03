const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    type: String, // 'General' or 'Specific'
    dishName: String,
    rating: String, // 'Good', 'Average', 'Bad'
    comment: String,
    date: Date,
    day: String
});

module.exports = mongoose.model('Feedback', feedbackSchema);