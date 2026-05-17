const mongoose = require("mongoose");

const quizResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  answers: { type: Object, required: true }, 
  career: { type: String }, 
  createdAt: { type: Date, default: Date.now },
});

const QuizResult = mongoose.models.QuizResult || mongoose.model("QuizResult", quizResultSchema);

module.exports = QuizResult;
