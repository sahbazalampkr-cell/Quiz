const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  questions: String,
  options: String,
  correctAnswer: Number,
});

module.exports = mongoose.model("Question", QuestionSchema);