const express = require("express");

const router = express.Router();

const User = require("../models/User");
const QuizResult = require("../models/QuizResponse");

router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("name email");

    const quizResults = await QuizResult.find().sort({
      createdAt: -1,
    });

    const latestCareerMap = {};

    quizResults.forEach((quiz) => {
      const userId = quiz.userId.toString();

      if (!latestCareerMap[userId]) {
        latestCareerMap[userId] = quiz.career;
      }
    });

    const mergedUsers = users
      .map((user) => ({
        _id: user._id,
        name: user.name,
        email: user.email,
        career:
          latestCareerMap[user._id.toString()] || null,
      }))
      .filter((user) => user.career);

    res.status(200).json(mergedUsers);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error fetching users",
    });
  }
});

module.exports = router;